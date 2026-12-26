#!/bin/bash
# Generate static HTML pages for each route by copying index.html
# This allows direct URL access to work on static hosting

set -e

OUT_DIR="${1:-.}"

ROUTES=(
  about
  vision
  news
  now
  involved
  newsletter
  2024-events
  2025-events
  2026-events
  mayoral-2025
  embankment-on-my-mind
  mcnair-eco-art
  bot-drawing
  og-test
  privacy
)

for route in "${ROUTES[@]}"; do
  mkdir -p "$OUT_DIR/$route"
  cp "$OUT_DIR/index.html" "$OUT_DIR/$route/index.html"
  echo "Created $OUT_DIR/$route/index.html"
done

# Served with a 404 status for any path without a page (`not_found_handling: "404-page"` in wrangler.jsonc);
# React Router's catch-all route renders pages/not-found.tsx.
cp "$OUT_DIR/index.html" "$OUT_DIR/404.html"
echo "Created $OUT_DIR/404.html"

echo "Done - generated ${#ROUTES[@]} static pages + 404.html"
