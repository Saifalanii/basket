"""The graffiti board: spray paint on a real photograph of painted concrete, worn where that paint is worn.

python3 tools/graffiti.py <painted_concrete_diff_1k.jpg from Poly Haven> <Knewave-Regular.ttf> <SedgwickAveDisplay-Regular.ttf> <out.jpg>
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd

wall, fat, hand, out = sys.argv[1:5]
N = 2048  # twice what it is saved as
rnd = np.random.default_rng(8)
ph = np.asarray(Image.open(wall).convert('RGB').resize((N, N), Image.LANCZOS)).astype(float) / 255
ph = np.roll(ph, (500, -330), (0, 1))
# Where the photograph's own green paint still sits, and its fine relief.
green = ph[..., 1] - 0.5 * (ph[..., 0] + ph[..., 2])
paint = np.clip((nd.gaussian_filter(green, 1.0) - 0.035) / 0.045, 0, 1)
grey = ph.mean(2)
relief = np.clip(grey / (nd.gaussian_filter(grey, 24) + 1e-3), 0.6, 1.5)
yy, xx = np.mgrid[0:N, 0:N].astype(float)


def noise(size, seed):
    r = np.random.default_rng(seed)
    a = nd.gaussian_filter(r.standard_normal((N // 4, N // 4)), size / 4, mode='wrap')
    a = np.asarray(Image.fromarray(a).resize((N, N), Image.BICUBIC))
    return a / a.std()


def rgb(h):
    return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255


img = np.ones((N, N, 3)) * rgb('#2a2833')


def lay(mask, colour, strength=1.0):
    global img
    m = np.clip(mask * strength, 0, 1)[..., None]
    img = img * (1 - m) + (colour if isinstance(colour, np.ndarray) and colour.ndim == 3 else rgb(colour)) * m


def fog(cx, cy, r, colour, strength, seed):
    """A cloud from a can: dense in the middle, single droplets at its edge."""
    d = np.hypot(xx - cx * 2, yy - cy * 2) / (r * 2) + 0.10 * noise(60, seed)
    dense = np.clip(1.15 - d, 0, 1) ** 1.3
    grain = np.random.default_rng(seed).random((N, N))
    lay(nd.gaussian_filter((grain < dense * 1.1).astype(float), 1.1), colour, strength)


def soft(mask, blur=1.3):
    return nd.gaussian_filter(mask.astype(float), blur)


def away(mask):  # how far outside (+) or inside (-)
    return nd.distance_transform_edt(~mask) - nd.distance_transform_edt(mask)


def wobble(mask, by, seed):
    """A hand does not draw a perfect edge."""
    return nd.map_coordinates(mask.astype(float), [yy + by * noise(50, seed), xx + by * noise(50, seed + 1)], order=1) > 0.5


def letter(ch, box, turn, lean, font=fat):
    """One letter stretched into a box (in board pixels), turned and leaning."""
    f = ImageFont.truetype(font, 900)
    b = f.getbbox(ch)
    im = Image.new('L', (b[2] - b[0], b[3] - b[1]))
    ImageDraw.Draw(im).text((-b[0], -b[1]), ch, font=f, fill=255)
    x0, y0, x1, y1 = [2 * v for v in box]
    im = im.resize((x1 - x0, y1 - y0), Image.LANCZOS)
    w, h = im.size
    im = im.transform((w, h), Image.AFFINE, (1, lean, -lean * h / 2, 0, 1, 0), Image.BICUBIC)
    big = Image.new('L', (N, N))
    im = im.rotate(turn, expand=True, resample=Image.BICUBIC)
    big.paste(im, ((x0 + x1 - im.size[0]) // 2, (y0 + y1 - im.size[1]) // 2))
    return np.asarray(big) > 127


def drips(mask, count, long, wide, seed):
    """Paint that ran down from the lower edge of a shape."""
    r = np.random.default_rng(seed)
    got = np.zeros((N, N), bool)
    cols = np.flatnonzero(mask.any(0))
    for c in r.choice(cols, count, replace=False):
        y = np.flatnonzero(mask[:, c])[-1]
        L, w = int(long * (0.3 + 0.9 * r.random()) * 2), wide * (0.7 + 0.6 * r.random())
        t = np.linspace(0, 1, L)
        for k, q in enumerate(t):
            ww = w * (1.5 - 0.9 * min(1, q * 4)) if q < 0.25 else w * 0.6
            a = int(c + 1.5 * np.sin(k / 50))
            if y + k < N: got[min(N - 1, y + k), max(0, int(a - ww)):int(a + ww) + 1] = True
        yb = min(N - 1, y + L)
        got |= (xx - c) ** 2 + ((yy - yb) * 0.75) ** 2 < (w * 0.95) ** 2
    return got


# ---- The wall, painted over many times: old clouds of colour, mostly near the edges ----
for a in [(120, 330, 190, '#d3238c', .85, 1), (905, 330, 200, '#1e8fd6', .85, 2), (150, 740, 210, '#1677c9', .8, 3), (890, 760, 210, '#d9287f', .8, 4),
          (512, 215, 250, '#5b2bc0', .8, 5), (330, 860, 150, '#17a6a0', .6, 6), (700, 880, 150, '#f07b1e', .55, 7), (300, 230, 110, '#14a3b8', .55, 8), (735, 225, 110, '#e8468a', .55, 9)]:
    fog(*a)
# Small tags by others, whole, in the corners that are left.
for text, x, y, size, turn, colour, k in [('swish', 140, 262, 84, 22, '#f4efe6', .75), ('pocket', 690, 262, 66, -22, '#f4efe6', .75), ('23', 830, 700, 84, 8, '#ffd33a', .85), ('hoops', 82, 712, 70, -8, '#f4efe6', .7)]:
    f = ImageFont.truetype(hand, size * 2)
    im = Image.new('L', (900, 500)); ImageDraw.Draw(im).text((40, 40), text, font=f, fill=255)
    im = im.rotate(turn, expand=True, resample=Image.BICUBIC); big = Image.new('L', (N, N)); big.paste(im, (x * 2 - 40, y * 2 - 120)); lay(soft(np.asarray(big) > 127, 2), colour, k)

# The middle is rolled over darker, so that the ball shows in front of it.
inside = (xx > 2 * 292) & (xx < 2 * 732) & (yy > 2 * 392) & (yy < 2 * 790)
e = np.minimum(np.minimum(xx - 584, 1464 - xx), np.minimum(yy - 784, 1580 - yy)) + 7 * noise(16, 97)
roll = np.clip(e / 10, 0, 1) * (0.80 + 0.06 * noise(40, 98) + 0.05 * nd.gaussian_filter1d(np.random.default_rng(99).standard_normal((1, N)), 5, axis=1) * 3)
lay(np.clip(roll, 0, .93), '#211d2e')

# ---- KING, two letters on each side of the hoop ----
letters = [('K', (72, 372, 290, 700), 7, .02), ('I', (268, 402, 398, 778), 3, .0), ('N', (556, 402, 752, 778), -2, .0), ('G', (754, 378, 946, 696), -7, -.02)]
order = [1, 2, 0, 3]
for i in order:
    ch, box, turn, lean = letters[i]
    m = letter(ch, box, turn, lean)
    m = away(m) < (1 if ch == 'N' else 9)  # fatter and rounder, but an N must stay open
    m = soft(m, 5 if ch == 'N' else 9) > 0.5
    m = wobble(m, 5, 30 + i * 3)
    d = away(m)
    # A block of shadow to the lower right, a thick black line, then the letter.
    block = np.zeros_like(m)
    for s in range(0, 44, 2): block |= np.roll(m, (s, int(s * (0.75 if i < 2 else -0.75))), (0, 1))
    bd = away(block)
    lay(soft(bd < 15, 2), '#100d17')
    lay(soft(block), '#5a25c4'); lay(soft(block & (noise(30, 50 + i) > 0.5)), '#7a3ae6', .6)
    lay(soft(d < 15, 1.6), '#100d17')
    top, low = [(box[1] * 2), (box[3] * 2)]
    t = np.clip((yy - top) / (low - top) + 0.05 * noise(80, 60 + i), 0, 1)[..., None]
    fill = rgb('#fbf7ee') * (1 - t) + rgb('#b9bccb') * t
    low_ = np.clip((t[..., 0] - 0.56) * 3.2, 0, 1)
    speck = np.random.default_rng(70 + i).random((N, N))
    lay(soft(m), fill)
    lay(soft(m & (speck < low_ * 0.75), 1.2), '#27b4dc' if i < 2 else '#ef3f93', .95)   # a fade from the can
    # Light along the upper left edge, and a few bubbles of it.
    hi = m & (d < -13) & (d > -22) & (np.roll(d, (14, 14), (0, 1)) - d > 9)
    lay(soft(hi, 1.6), '#ffffff', .95)
    lay(soft(drips(m & (d < 0), 3, 95, 6, 80 + i) & ~m, 1.3), '#3fb9dc' if i < 2 else '#ef6aa8')

# ---- The crown, clear above the square ----
cx, base = 1024, 684
pts = [(-330, 0), (-400, -236), (-222, -118), (-176, -340), (-70, -140), (14, -392), (70, -150), (190, -318), (216, -120), (384, -272), (330, 0), (160, 26), (0, 34), (-160, 26)]
tilt = np.radians(-4); pts = [(x * np.cos(tilt) - y * np.sin(tilt), x * np.sin(tilt) + y * np.cos(tilt)) for x, y in (np.array(pts) * 0.80)]  # drawn in one go, by hand
im = Image.new('L', (N, N)); ImageDraw.Draw(im).polygon([(cx + x, base + y) for x, y in pts], fill=255)
m = wobble(soft(away(np.asarray(im) > 127) < 6, 6) > .5, 4, 90)
for x, y in (pts[1], pts[3], pts[5], pts[7], pts[9]): m |= np.hypot(xx - cx - x, yy - base - y + 4) < 21 + 3 * noise(30, 95)
d = away(m)
block = np.zeros_like(m)
for s in range(0, 30, 2): block |= np.roll(m, s, 0)
lay(soft(away(block) < 16, 2), '#100d17'); lay(soft(block), '#a2420e'); lay(soft(d < 14, 1.6), '#100d17')
t = np.clip((yy - 330) / 400 + 0.06 * noise(70, 91), 0, 1)[..., None]
lay(soft(m), rgb('#ffe54a') * (1 - t) + rgb('#ffab12') * t)
speck = np.random.default_rng(92).random((N, N))
lay(soft(m & (speck < np.clip((t[..., 0] - .62) * 2.6, 0, .8)), 1.2), '#f2621a', .9)
band = np.abs(yy - (base - 36 + 20 * ((xx - cx) / 264) ** 2 * -1 - np.tan(-tilt) * (xx - cx))) < 7 + 1.5 * noise(20, 93)
lay(soft(m & band & (d < -16), 1.5), '#100d17')
for x in (-150, 0, 150): lay(soft(np.hypot((xx - cx - x) * (1.2 if x else 1), yy - base + 80 + 0.07 * x) < (19 if x else 25) + 2 * noise(24, 94), 1.5), '#e0246f' if x == 0 else '#1a9be0')
lay(soft(m & (d < -12) & (d > -20) & (np.roll(d, (14, 14), (0, 1)) - d > 9), 1.5), '#fffbe0')

# Splashes flicked from a brush.
r = np.random.default_rng(5)
for _ in range(150):
    x, y, s = r.uniform(110, 1940), r.uniform(330, 1800), 2 + 9 * r.random() ** 4
    if 560 < x < 1490 and y > 760: continue
    a0, b0, a1, b1 = int(max(0, y - 14)), int(max(0, x - 14)), int(y + 15), int(x + 15)
    sub = np.hypot(xx[a0:a1, b0:b1] - x, yy[a0:a1, b0:b1] - y) < s
    img[a0:a1, b0:b1][sub] = rgb(['#ffffff', '#ffd33a', '#ef3f93', '#27b4dc', '#100d17'][r.integers(5)])

# ---- Years outside: the paint has gone where the photograph's has, and its relief shows through ----
gone = (1 - paint) * np.clip(0.55 + 0.5 * noise(90, 100), 0, 1)
chips = np.clip(gone * 1.25, 0, 1)
bare = np.clip(ph.mean(2, keepdims=True) * np.array([1.06, 1.0, .96]) * 1.15, 0, 1)
lip = np.clip(nd.gaussian_filter(chips, 1.5) - np.roll(nd.gaussian_filter(chips, 1.5), (3, 3), (0, 1)), -1, 1)[..., None]
img = img * (1 - chips[..., None] * .80) + bare * chips[..., None] * .80
img = img * relief[..., None] ** 0.9 * (1 - 0.35 * np.clip(lip, 0, 1)) + 0.10 * np.clip(-lip, 0, 1)
img *= (1 + 0.035 * noise(200, 101))[..., None]
Image.fromarray((np.clip(img, 0, 1) * 255).astype('uint8')).resize((N // 2, N // 2), Image.LANCZOS).save(out, quality=88, optimize=True)
