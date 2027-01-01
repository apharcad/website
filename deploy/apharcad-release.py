#!/usr/bin/python3 -I
from contextlib import closing
import fcntl
import hashlib
import os
from pathlib import Path
import pwd
import re
import shutil
import signal
import sqlite3
import subprocess
import sys
import tarfile
import tempfile
import time

ROOT = Path("/srv/apharcad")
APP_USER = "apharcad"
DOMAIN = "apharcad.com"
LIMIT = 256 * 1024 * 1024
MANAGED_ID = re.compile(r"[a-f0-9]{40}-[0-9]+-[0-9]+")
RELEASE_ID = re.compile(r"[a-f0-9]{40}(?:-[0-9]+-[0-9]+)?")
PENDING = 42
RETAIN = 5


def curl(path):
    result = subprocess.check_output([
        "/usr/bin/curl", "--fail", "--silent", "--show-error", "--max-time", "10",
        "--write-out", "\n%{http_code}", "--resolve", f"{DOMAIN}:443:127.0.0.1",
        f"https://{DOMAIN}{path}",
    ])
    body, status = result.rsplit(b"\n", 1)
    if status != b"200":
        raise ValueError(f"HTTPS check for {path} returned {status.decode()}")
    return body


def current_target(name):
    link = ROOT / name
    target = link.resolve(strict=True)
    if not link.is_symlink() or target.parent != ROOT / "releases" or not RELEASE_ID.fullmatch(target.name):
        raise ValueError(f"Invalid Apharcad {name} link")
    return target


def switch(name, target):
    with tempfile.TemporaryDirectory(dir=ROOT) as work:
        link = Path(work) / name
        link.symlink_to(target, target_is_directory=True)
        link.replace(ROOT / name)


def verify(release):
    expected = (release / "REVISION").read_text().strip().encode()
    if curl("/release.txt").strip() != expected:
        raise ValueError("HTTPS reported a different release")
    curl("/up")
    curl("/")
    curl("/sitemap.xml")


def activate(release):
    old_current = current_target("current")
    old_previous = current_target("previous")
    if old_current == release:
        verify(release)
        return
    try:
        switch("previous", old_current)
        switch("current", release)
        verify(release)
    except BaseException:
        switch("current", old_current)
        switch("previous", old_previous)
        verify(old_current)
        print(f"Restored {old_current.name} after activation failed.", flush=True)
        raise


def extract(stream, digest, release):
    # Buffer the artifact in a private temporary file and verify it before extraction.
    with tempfile.TemporaryFile(dir=ROOT / "incoming") as archive:
        received = 0
        checksum = hashlib.sha256()
        while chunk := stream.read(1024 * 1024):
            received += len(chunk)
            if received > LIMIT:
                raise ValueError("Release archive exceeds the upload limit")
            checksum.update(chunk)
            archive.write(chunk)
        if checksum.hexdigest() != digest:
            raise ValueError("Release archive checksum mismatch")
        archive.seek(0)

        with tarfile.open(fileobj=archive, mode="r:gz") as bundle:
            names = set()
            expanded = 0
            for entry in bundle:
                name = Path(entry.name)
                if (
                    name.is_absolute() or ".." in name.parts
                    or any(part in {".git", "auth.json"} or
                           (part.startswith(".env") and (name != Path(".env.example")))
                           for part in name.parts)
                    or not (entry.isfile() or entry.isdir())
                ):
                    raise ValueError(f"Disallowed archive item: {entry.name!r}")
                expanded += entry.size
                if name in names or len(names) >= 100_000 or expanded > 2 * LIMIT:
                    raise ValueError("Invalid or oversized expanded release")
                names.add(name)
                # Ignore archived owners, permissions and special file metadata.
                bundle.extract(
                    entry.replace(uid=None, gid=None, mode=0o755 if entry.isdir() else 0o644),
                    path=release, set_attrs=True, filter="data",
                )


def artisan(release, *args, accepted=(0,)):
    result = subprocess.run([
        "/usr/sbin/runuser", "-u", APP_USER, "--", "/usr/bin/php8.4", "artisan",
        *args, "--no-interaction", "--no-ansi",
    ], cwd=release, stdin=subprocess.DEVNULL, timeout=180)
    if result.returncode not in accepted:
        raise ValueError(f"Artisan {args[0]} failed ({result.returncode})")
    return result.returncode


def backup_database(release):
    db = ROOT / "shared/data/database.sqlite"
    target = ROOT / "backups" / f"{release.name}.sqlite"
    # SQLite's online backup API includes changes in the WAL and verifies a consistent snapshot.
    deadline = time.monotonic() + 60

    def check_deadline(_status, _remaining, _total):
        if time.monotonic() >= deadline:
            raise TimeoutError("SQLite backup exceeded 60 seconds")

    with tempfile.TemporaryDirectory(dir=target.parent) as work:
        temporary = Path(work) / "backup.sqlite"
        with closing(sqlite3.connect(f"{db.as_uri()}?mode=ro", uri=True, timeout=5)) as source:
            with closing(sqlite3.connect(temporary)) as backup:
                source.backup(backup, pages=128, progress=check_deadline)
                if backup.execute("PRAGMA quick_check").fetchall() != [("ok",)]:
                    raise ValueError("SQLite backup failed integrity verification")
        temporary.chmod(0o600)
        temporary.replace(target)
    print(f"Verified SQLite backup: {target}", flush=True)


def prepare(release, stream, digest, operation):
    release.mkdir()
    try:
        extract(stream, digest, release)
        revision = release.name.split("-", 1)[0]
        if (release / "REVISION").read_text().strip() != revision:
            raise ValueError("Archive revision does not match the requested release")
        for relative in ("artisan", "vendor/autoload.php", "public/build/manifest.json"):
            if not (release / relative).is_file():
                raise ValueError(f"Missing {relative}")
        if (release / "public/hot").exists():
            raise ValueError("A Vite development marker is present")

        (release / ".env").symlink_to(ROOT / "shared/.env")
        (release / "public/release.txt").write_text(f"{revision}\n")
        for name in ("app", "logs"):
            path = release / "storage" / name
            if path.exists():
                shutil.rmtree(path)
            path.symlink_to(ROOT / "shared/storage" / name, target_is_directory=True)
        user = pwd.getpwnam(APP_USER)
        for relative in ("bootstrap/cache", "storage/framework"):
            path = release / relative
            path.mkdir(parents=True, exist_ok=True)
            for child in (path, *path.rglob("*")):
                os.chown(child, user.pw_uid, user.pw_gid)

        status = artisan(release, "migrate:status", f"--pending={PENDING}", accepted=(0, PENDING))
        if status == PENDING and operation == "deploy":
            raise ValueError("Pending migrations require a manual migrate run")
        artisan(release, "optimize")
        if status == PENDING and operation == "migrate":
            backup_database(release)
            artisan(release, "migrate", "--force")
            artisan(release, "migrate:status", f"--pending={PENDING}")
        (release / ".release-ready").touch(exist_ok=False)
    except BaseException:
        shutil.rmtree(release)
        raise


def prune():
    protected = {current_target("current"), current_target("previous")}
    releases = sorted(
        (release for release in (ROOT / "releases").iterdir()
         if not release.is_symlink() and MANAGED_ID.fullmatch(release.name)
         and (release / ".release-ready").is_file()),
        key=lambda release: (release / ".release-ready").stat().st_mtime_ns,
        reverse=True,
    )
    for release in releases:
        if len(protected) >= RETAIN:
            if release not in protected:
                shutil.rmtree(release)
        else:
            protected.add(release)


def process(stream):
    fields = stream.readline(256).decode("ascii").split()
    if len(fields) not in (2, 3):
        raise ValueError("Invalid release request")
    operation, release_id = fields[:2]
    if not RELEASE_ID.fullmatch(release_id):
        raise ValueError("Invalid release ID")
    release = ROOT / "releases" / release_id
    current_target("current")
    current_target("previous")
    if operation == "rollback" and len(fields) == 2:
        if release.is_symlink() or not (release / "public/release.txt").is_file():
            raise ValueError("Unknown rollback release")
        if MANAGED_ID.fullmatch(release_id) and not (release / ".release-ready").is_file():
            raise ValueError("Rollback release is incomplete")
        artisan(release, "migrate:status", f"--pending={PENDING}")
        activate(release)
    elif operation in ("deploy", "stage", "migrate") and len(fields) == 3:
        if not MANAGED_ID.fullmatch(release_id) or not re.fullmatch(r"[a-f0-9]{64}", fields[2]):
            raise ValueError("Invalid artifact identity")
        prepare(release, stream, fields[2], operation)
        if operation == "stage":
            prune()
            print(f"Staged release: {release_id}")
            return
        activate(release)
    else:
        raise ValueError("Unsupported production operation")
    prune()
    print(f"Live release: {release_id}", flush=True)


def interrupted(signum, _frame):
    raise RuntimeError(f"Release interrupted by signal {signum}")


if __name__ == "__main__":
    os.umask(0o022)
    for sig in (signal.SIGTERM, signal.SIGHUP):
        signal.signal(sig, interrupted)
    try:
        with (ROOT / ".release.lock").open("a") as lock:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
            process(sys.stdin.buffer)
    except Exception as error:
        sys.exit(f"Apharcad release failed: {error}")
