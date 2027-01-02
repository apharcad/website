#!/usr/bin/env bash
set -euo pipefail
umask 022

root=/srv/apharcad
controller=/usr/local/sbin/apharcad-release
snippet=/etc/nginx/snippets/apharcad-laravel.conf
source_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
key_file=${1:?Provide the GitHub Actions deploy public key file}

test "$(id -u)" -eq 0
test -L "$root/current"
test -f "$root/shared/.env"
test -f "$root/shared/data/database.sqlite"
test -r "$snippet"
test -x /usr/bin/php8.4
/usr/bin/python3 -I -c 'import tarfile; assert hasattr(tarfile, "data_filter")'
getent passwd apharcad >/dev/null
pubkey=$(awk 'NR == 1 && $1 == "ssh-ed25519" && $2 ~ /^[A-Za-z0-9+\/=]+$/ {print $1, $2} END {if (NR != 1) exit 1}' "$key_file")
test -n "$pubkey"
ssh-keygen -lf "$key_file" >/dev/null

exec 9>>"$root/.release.lock"
flock -n 9
release=$(readlink -f "$root/current")
[[ "$release" == "$root/releases/"* ]]
revision=$(cat "$release/REVISION")
[[ "$revision" =~ ^[a-f0-9]{40}$ ]]
test -d "$release/public/build/assets"

# Prepare stable application storage while preserving the initial release as a rollback.
install -d -o root -g apharcad -m 0750 "$root/shared/storage"
for name in app logs; do
    directory="$root/shared/storage/$name"
    if [[ ! -d "$directory" ]]; then
        cp -a "$release/storage/$name/" "$directory/"
    fi
    test ! -L "$directory"
    chown -R apharcad:apharcad "$directory"
    chmod 0750 "$directory"
done
install -d -o root -g root -m 0700 "$root/incoming" "$root/backups"
if [[ ! -L "$root/previous" ]]; then
    ln -s "$release" "$root/previous"
fi
printf '%s\n' "$revision" > "$release/public/release.txt"

/usr/bin/install -m 0755 "$source_dir/apharcad-release.py" "$controller"
if ! id apharcad-deploy >/dev/null 2>&1; then
    useradd --system --user-group --home-dir /var/lib/apharcad-deploy --shell /bin/bash apharcad-deploy
fi
test "$(getent passwd apharcad-deploy | cut -d: -f6)" = /var/lib/apharcad-deploy
install -d -o root -g root -m 0755 /var/lib/apharcad-deploy/.ssh
keys=$(mktemp)
sudoers=$(mktemp)
original=$(mktemp)
trap 'rm -f "$keys" "$sudoers" "$original"' EXIT
printf 'restrict,command="/usr/bin/sudo -n -- %s" %s\n' "$controller" "$pubkey" > "$keys"
printf 'apharcad-deploy ALL=(root) NOPASSWD: %s ""\n' "$controller" > "$sudoers"
visudo -cf "$sudoers"
install -o root -g root -m 0644 "$keys" /var/lib/apharcad-deploy/.ssh/authorized_keys
install -o root -g root -m 0440 "$sudoers" /etc/sudoers.d/apharcad-release

cp "$snippet" "$original"
if ! grep -Fq '# Apharcad previous build assets' "$snippet"; then
    cat >> "$snippet" <<'NGINX'

# Apharcad previous build assets
location ^~ /build/assets/ {
    try_files $uri @apharcad_previous_assets;
}

location @apharcad_previous_assets {
    root /srv/apharcad/previous/public;
    try_files $uri =404;
}
NGINX
fi
if ! nginx -t || ! systemctl reload nginx; then
    cat "$original" > "$snippet"
    exit 1
fi
reported=$(curl --fail --silent --show-error --max-time 10 \
    --resolve apharcad.com:443:127.0.0.1 https://apharcad.com/release.txt)
[[ "$reported" == "$revision" ]]
printf 'Installed the release controller. Current revision: %s\n' "$revision"
