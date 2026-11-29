"""Refresh the design previews from the shipped UI.

The end-to-end suite is the source of truth for what the app looks like: it writes
`e2e/screenshots/*.png` in a real browser on every run. This script copies those into
`design/previews/` (2x) and rebuilds `design/contact-sheet.png`.

Run after `pnpm exec playwright test` (which needs `pnpm build` first):
    python design/render_screens.py
Requires Pillow (`pip install pillow`).
"""
from pathlib import Path
import math

from PIL import Image, ImageDraw

ROOT = Path(__file__).parent
SHOTS = ROOT.parent / 'e2e' / 'screenshots'
OUT = ROOT / 'previews'
OUT.mkdir(exist_ok=True)
SCALE = 2

# preview name -> e2e screenshot name
SCREENS = [
    ('01-overview', 'overview-chart'),
    ('02-log-weight', 'log-weight'),
    ('03-history', 'history'),
    ('04-settings', 'settings'),
    ('05-onboarding', 'onboarding'),
    ('06-empty-state', 'overview-empty'),
]


def preview(name: str, shot: str) -> Image.Image:
    source = SHOTS / f'{shot}.png'
    if not source.exists():
        raise SystemExit(f'missing {source}; run pnpm exec playwright test first')
    image = Image.open(source).convert('RGB')
    image = image.resize((image.width * SCALE, image.height * SCALE), Image.LANCZOS)
    image.save(OUT / f'{name}.png')
    return image


def main() -> None:
    images = [(name, preview(name, shot)) for name, shot in SCREENS]
    print(f'Generated {len(images)} previews')

    thumbs = []
    for name, image in images:
        thumb = image.copy()
        thumb.thumbnail((390, 844))
        thumbs.append((name, thumb))

    cols = 3
    cellw, cellh = 430, 928
    rows = math.ceil(len(thumbs) / cols)
    sheet = Image.new('RGB', (cols * cellw + 40, rows * cellh + 70), '#0f1210')
    draw = ImageDraw.Draw(sheet)
    draw.text((32, 17), 'MASS / SHIPPED UI', fill='#f2f3eb')
    for index, (name, image) in enumerate(thumbs):
        x = 30 + (index % cols) * cellw
        y = 52 + (index // cols) * cellh
        sheet.paste(image, (x, y))
        draw.text((x, y + 852), name.split('-', 1)[1].replace('-', ' ').upper(), fill='#c5f17c')
    sheet.save(ROOT / 'contact-sheet.png')
    print('Generated contact-sheet.png')


if __name__ == '__main__':
    main()
