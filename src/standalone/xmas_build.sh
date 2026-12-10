#!/bin/sh
# ./xmas_build.sh a1 classic Kids  → christmas-a1-lesson.html (shared Christmas games in xmas_steps.js + xmas_a1.js)
set -e
cd "$(dirname "$0")"
L="$1"; TH="$2"; TR="${3:-Kids}"
T=$(mktemp -d)
cp -r ../../site/emoji "$T/"
cat xmas_steps.js "xmas_$L.js" > "xmasgen_${L}_lesson.js"
LESSON="xmasgen_$L" OUT="$T/lingrow-academy.html" XMAS_THEME="$TH" XMAS_TRACK="$TR" python3 build_standalone.py
rm -f "xmasgen_${L}_lesson.js"
SITE_DIR="$T" node ../emoji_post.js
for i in 1 2 3; do node walk.js "$T/lingrow-academy.html" "$T" "$T/keys.json" >/dev/null; done
python3 inline_emoji.py "$T/lingrow-academy.html" "$T/emoji" "$T/keys.json"
cp "$T/lingrow-academy.html" "christmas-$L-lesson.html"
rm -rf "$T"
