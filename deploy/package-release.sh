#!/usr/bin/env bash
set -euo pipefail

revision=${1:?Expected commit SHA}
output=${2:?Expected archive path}
[[ "$revision" =~ ^[a-f0-9]{40}$ ]]
[[ "$(git rev-parse HEAD)" == "$revision" ]]
[[ -f public/build/manifest.json && -f vendor/autoload.php ]]

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
git archive "$revision" | tar -xf - -C "$work"
if [[ -n "$(find "$work" \( -type l -o \( -type f \( -name '.env' -o -name '.env.*' -o -name auth.json \) ! -name '.env.example' \) \) -print -quit)" ]]; then
    printf '%s\n' 'The source archive contains a symlink or a private configuration file.' >&2
    exit 1
fi
mkdir -p "$work/public"
cp -R public/build "$work/public/build"
cp -R vendor "$work/vendor"
printf '%s\n' "$revision" > "$work/REVISION"
tar -C "$work" -czf "$output" .
