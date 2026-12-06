#!/bin/sh
# CHOSING© DEPT. — publica dist/ na branch gh-pages (GitHub Pages), sem tocar na branch atual.
set -e
cd "$(dirname "$0")"
sh build.sh
IDX="$(mktemp)"; rm -f "$IDX"
GIT_INDEX_FILE="$IDX" git --work-tree=dist add -A -f .
TREE=$(GIT_INDEX_FILE="$IDX" git write-tree); rm -f "$IDX"
PARENT=$(git rev-parse -q --verify refs/remotes/origin/gh-pages || true)
MAIN=$(git rev-parse refs/remotes/origin/main)
# main como segundo pai: o GitHub já tem as mídias, então o push só leva o que mudou
COMMIT=$(git commit-tree "$TREE" ${PARENT:+-p "$PARENT"} -p "$MAIN" -m "Publica o site ($(git rev-parse --short HEAD))")
git push -q origin "$COMMIT:refs/heads/gh-pages"
git fetch -q origin gh-pages
echo "gh-pages -> $COMMIT"
