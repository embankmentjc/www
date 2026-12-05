#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11"
# dependencies = ["click", "pillow"]
# ///
"""Render a 1200x630 OG card per section of every page in `pages/sections/<key>.json`.

Each card is the section's image (else the page's `pool` in turn, else the page's `img`), cover-cropped, with a dark band carrying the page label and
section title. `functions/worker.ts` points `og:image` at `/images/og/<key>/<id>.jpg` for `<path>?s=<id>`.
"""
import json
import sys
from functools import partial
from pathlib import Path

from click import argument, command, option
from PIL import Image, ImageDraw, ImageFont, ImageOps

err = partial(print, file=sys.stderr)

ROOT = Path(__file__).resolve().parent.parent
REGISTRIES = ROOT / 'pages' / 'sections'
OG = ROOT / 'public' / 'images' / 'og'
FONT_BOLD = ROOT / 'public' / 'fonts' / 'lato-700.ttf'
W, H = 1200, 630
PAD = 56


def wrap(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, width: int) -> list[str]:
    lines: list[str] = []
    for word in text.split():
        if lines and draw.textlength(f'{lines[-1]} {word}', font=font) <= width:
            lines[-1] = f'{lines[-1]} {word}'
        else:
            lines.append(word)
    return lines


def render(src: Path, label: str, title: str, dst: Path) -> None:
    img = ImageOps.fit(Image.open(src).convert('RGB'), (W, H), Image.Resampling.LANCZOS)
    # Darken the bottom ~60%, reaching full strength well above the eyebrow, so the title reads on any image.
    band = H * 3 // 5
    alpha = Image.linear_gradient('L').resize((W, band)).point(lambda v: int(min(1, v / 255 * 1.8) * 0.85 * 255))
    shade = Image.new('RGB', (W, band), 'black')
    img.paste(shade, (0, H - band), alpha)
    draw = ImageDraw.Draw(img)
    eyebrow = ImageFont.truetype(str(FONT_BOLD), 26)
    head = ImageFont.truetype(str(FONT_BOLD), 54)
    lines = wrap(draw, title, head, W - 2 * PAD)
    line_h = 64
    y = H - PAD + 8 - line_h * len(lines)
    draw.text((PAD, y - 44), f'THE EMBANKMENT · {label.upper()}' if label else 'THE EMBANKMENT', font=eyebrow, fill='#84c450')
    for i, line in enumerate(lines):
        draw.text((PAD, y + i * line_h), line, font=head, fill='white')
    dst.parent.mkdir(parents=True, exist_ok=True)
    img.save(dst, quality=85, optimize=True)


def fallbacks(page: dict) -> dict[str, str]:
    """Card images for a page's sections that name none: its `pool` in turn, in page order (so neighbors differ), else
    its `img`."""
    pool = page.get('pool') or [page['img']]
    bare = [s['id'] for s in page['sections'] if not s.get('img')]
    return {id: pool[i % len(pool)] for i, id in enumerate(bare)}


@command
@option('-f', '--force', is_flag=True, help='Re-render cards that are newer than their inputs')
@argument('targets', nargs=-1)
def main(force: bool, targets: tuple[str, ...]) -> None:
    """Render OG cards for TARGETS (`<key>` for a page's sections, `<key>/<id>` for one; default: all)."""
    registries = {p.stem: json.loads(p.read_text()) for p in sorted(REGISTRIES.glob('*.json'))}
    known = {k for k in registries} | {f'{k}/{s["id"]}' for k, page in registries.items() for s in page['sections']}
    unknown = set(targets) - known
    if unknown:
        raise SystemExit(f'Unknown target(s): {", ".join(sorted(unknown))}')
    for key, page in registries.items():
        registry = REGISTRIES / f'{key}.json'
        fallback = fallbacks(page)
        for s in page['sections']:
            if targets and key not in targets and f'{key}/{s["id"]}' not in targets:
                continue
            src = ROOT / 'public' / (s.get('img') or fallback[s['id']]).lstrip('/')
            dst = OG / key / f"{s['id']}.jpg"
            newest_input = max(src.stat().st_mtime, registry.stat().st_mtime, Path(__file__).stat().st_mtime)
            if not force and dst.exists() and dst.stat().st_mtime >= newest_input:
                continue
            render(src, page['label'], s['title'], dst)
            err(f'wrote {dst.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
