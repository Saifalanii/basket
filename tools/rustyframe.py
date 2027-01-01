"""The worn frame of the graffiti board: purple paint flaking off rusty steel, after a real photograph.

python3 tools/rustyframe.py <rusty_metal_04_diff_1k.jpg from Poly Haven> <out.jpg>
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
N = 1024
ph = np.asarray(Image.open(sys.argv[1]).convert('RGB').resize((640, 640), Image.LANCZOS)).astype(float) / 255
ph = np.tile(ph, (2, 2, 1))[:N, :N]
def noise(size, seed):
    a = nd.gaussian_filter(np.random.default_rng(seed).standard_normal((N, N)), size, mode='wrap'); return a / a.std()
# Paint in the photograph is pale and bluish, rust is red. More of the paint is left here than there.
red = nd.gaussian_filter(ph[..., 0] - ph[..., 2], 0.6)
rust = np.clip((red - 0.095 - 0.07 * np.clip(0.75 - 0.75 * noise(38, 3), 0, 2.2)) / 0.03, 0, 1)
grey = ph.mean(2); relief = np.clip(grey / (nd.gaussian_filter(grey, 20) + 1e-3), .6, 1.5)[..., None]
paint = np.array([0.45, 0.24, 0.86]) * (1 + 0.13 * noise(50, 4) + 0.05 * noise(5, 5))[..., None]
stain = np.clip(nd.gaussian_filter(rust, (16, 2)) * 1.1 - .15, 0, .6)[..., None]  # it runs down
paint = paint * (1 - stain) + np.array([.24, .10, .09]) * stain
paint = paint * (0.72 + 0.28 * relief)
steel = np.clip(ph * 1.45, 0, 1) * (0.8 + 0.2 * relief)
# Here and there the steel has been rubbed bright.
rub = np.clip(noise(20, 6) - .7, 0, 1)[..., None]; steel = steel * (1 - .7 * rub) + np.array([.50, .50, .54]) * relief * .7 * rub
m = rust[..., None]
soft = nd.gaussian_filter(rust, 1.2); edge = np.clip(soft - np.roll(soft, (2, 1), (0, 1)), -1, 1)[..., None]
img = paint * (1 - m) + steel * m
img = img * (1 - .9 * np.clip(edge, 0, 1)) + .55 * np.clip(-edge, 0, 1) * np.array([.8, .7, 1])  # the thickness of the paint
print('bare', round(float(rust.mean()), 2))
Image.fromarray((np.clip(img, 0, 1) * 255).astype('uint8')).save(sys.argv[2], quality=86, optimize=True)
