"""Lays the stills of tools/splash.py out as one picture: python3 splash-sheet.py <folder of the stills> <splash.webp>"""
import sys, numpy as np
from PIL import Image, ImageFilter
o = Image.new('RGBA', (2400, 2296))
for i in range(35):
    a = np.asarray(Image.open(f'{sys.argv[1]}/f{4 + 2 * i:02}.png').convert('RGBA')).astype(float)
    P = np.concatenate([a[..., :3] * a[..., 3:] / 255, a[..., 3:]], 2).clip(0, 255).astype('u1')
    # the speckle of the drawing out of it, then brighter
    b = np.stack([np.asarray(Image.fromarray(P[..., k]).filter(ImageFilter.MedianFilter(3))) for k in range(4)], 2).astype(float)
    A = np.where(b[..., 3:] < 5, 0, b[..., 3:])
    rgb = np.where(A > 0, 255 * (b[..., :3] / np.maximum(A, 1)).clip(0, 1) ** .72, (20, 150, 205))
    o.paste(Image.fromarray(np.concatenate([rgb, A], 2).clip(0, 255).astype('u1'), 'RGBA'), (i % 5 * 480, i // 5 * 328))
o.save(sys.argv[2], quality=68, alpha_quality=60, method=6)
