#!/bin/sh
# The moon's glow plane in the 3D scene leaves a faint hard edge (~5 levels above the sky) in the cover stills.
# Lower everything by 5 levels but never below the sky colour (#0a0b0f), which hides the edge and keeps the glow.
cd "$(dirname "$0")/../assets/captures" || exit 1
for f in shot-cover-feed shot-cover-story; do
  ffmpeg -loglevel error -y -i "$f.png" -vf "lutrgb=r='max(val-5,10)':g='max(val-5,11)':b='max(val-5,15)'" "$f-clean.png" && echo "cleaned $f"
done
