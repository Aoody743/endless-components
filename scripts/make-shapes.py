"""Draws the hand-made edges used by the brush and seal buttons, and writes them into components/shapes.css.
Run: python3 scripts/make-shapes.py   Change the seeds for a different hand."""
import math, random
from pathlib import Path
from urllib.parse import quote

def edge(rng, x0, x1, y, wobble, step):
    """A slow wander along a line, the way a hand drifts."""
    n = max(2, round(abs(x1 - x0) / step))
    phase, value, pts = rng.uniform(0, 6), 0, []
    for i in range(n + 1):
        value = value * 0.7 + rng.uniform(-1, 1) * wobble * 0.5
        pts.append((x0 + (x1 - x0) * i / n, y + value + math.sin(phase + i * 0.35) * wobble * 0.5))
    return pts

def path(pts):
    return 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + 'Z'

def brush(seed):
    rng = random.Random(seed)
    top = edge(rng, 7, 262, 3.5, 2.2, 9)
    bottom = edge(rng, 266, 5, 60, 2.4, 9)
    # Bristles leave the paper one by one at the right.
    tip, y, count = [], 5.0, 11
    for i in range(count):
        h = 54 / count
        reach = rng.uniform(272, 299)
        back = rng.uniform(252, 268)
        tip += [(reach, y + h * 0.35), (reach - rng.uniform(1, 5), y + h * 0.6), (back, y + h * 0.95)]
        y += h
    start = [(3, 52), (0.8, 38), (2.4, 24), (1.2, 13)]
    dry = []
    for _ in range(9):  # thin gaps where the brush runs dry
        x, yy, w = rng.uniform(196, 244), rng.uniform(9, 55), rng.uniform(16, 44)
        t = rng.uniform(0.35, 0.8)
        dry.append(path([(x, yy), (x + w * 0.5, yy - t), (x + w, yy + 0.2), (x + w * 0.5, yy + t)]))
    return path(top + tip + bottom + start) + ''.join(dry), 300, 64

def seal(seed, worn):
    rng = random.Random(seed)
    w, h, m = 240, 64, 1.6
    def side(a, b, fixed, vertical, inward):
        pts, n = [], round(abs(b - a) / 6)
        for i in range(n + 1):
            v = a + (b - a) * i / n
            cut = rng.uniform(0, 1.1) + (rng.uniform(1.2, 3) if worn and rng.random() < 0.1 else 0)
            f = fixed + inward * cut
            pts.append((f, v) if vertical else (v, f))
        return pts
    outline = side(3, w - 4, m, False, 1) + side(3, h - 3, w - m, True, -1) + side(w - 3, 4, h - m, False, -1) + side(h - 4, 3, m, True, 1)
    d = path(outline)
    if worn:
        for _ in range(34):  # specks the ink missed, kept near the edges and away from the words
            x = rng.choice([rng.uniform(4, 16), rng.uniform(178, 236), rng.uniform(178, 236)])
            y, r = rng.uniform(4, 60), rng.uniform(0.35, 1.25)
            d += path([(x + r * rng.uniform(0.6, 1.2) * math.cos(a), y + r * rng.uniform(0.6, 1.2) * math.sin(a)) for a in (0, 1.2, 2.5, 3.8, 5.1)])
    return d, w, h

def uri(shape):
    d, w, h = shape
    svg = f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {w} {h}' preserveAspectRatio='none'><path fill-rule='evenodd' d='{d}'/></svg>"
    safe = " =:/'.,"
    return 'url("data:image/svg+xml,' + quote(svg, safe=safe) + '")'

out = Path(__file__).parent.parent / 'components' / 'shapes.css'
out.write_text(f"""/* Drawn by scripts/make-shapes.py. Do not edit by hand. */
:root {{
  --shape-brush: {uri(brush(11))};
  --shape-seal-worn: {uri(seal(5, True))};
  --shape-seal-full: {uri(seal(5, False))};
}}
""")
print(out.stat().st_size, 'bytes')
