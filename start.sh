#!/usr/bin/env bash
# ORIGEN — cross-platform launcher (Linux / macOS)
set -e
FILE="$(cd "$(dirname "$0")" && pwd)/index.html"
echo "☕  ORIGEN — Café de especialidad"
echo "   Opening the site in your browser..."
if command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$FILE" >/dev/null 2>&1 &
elif command -v open >/dev/null 2>&1; then
  open "$FILE"
else
  echo "   Open this file manually: $FILE"
fi
echo "   ✓ Listo. (Mar–Dom · 8 a 20 h · Rambla 1912)"
