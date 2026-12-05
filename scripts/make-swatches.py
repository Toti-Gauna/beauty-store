"""Render textured swatch illustrations (cream swipes and pencil/mascara strokes) for every shade.

They are illustrations made from the shade colours in the concept data, not photos of the real products.
Output: public/assets/sw/<product>-<index>.webp
"""
import os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'assets', 'sw')
os.makedirs(OUT, exist_ok=True)

SHADES = {
    'foundation-stick': ('cream', ['#ecd0bd', '#d2a184', '#9a6646']),
    'shine-define': ('cream', ['#7a5848', '#e5c9a6', '#c48e93', '#4f4652', '#a5703f']),
    'browgenius': ('pencil', ['#c7a47a', '#8c6649', '#4e3427', '#7c7a7e', '#1c1a1d']),
    'everlove': ('mascara', ['#18141a', '#5a3a2c', '#24357a']),
}


def hexrgb(h):
    h = h.lstrip('#')
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32) / 255.0


def noise(shape, sigma, seed):
    r = np.random.default_rng(seed).standard_normal(shape).astype(np.float32)
    r = gaussian_filter(r, sigma)
    return r / (np.abs(r).max() + 1e-6)


def shade(height, base, spec_k=0.55, rough=1.0):
    gy, gx = np.gradient(height)
    nx, ny, nz = -gx * 9 * rough, -gy * 9 * rough, np.ones_like(height)
    n = np.sqrt(nx * nx + ny * ny + nz * nz)
    nx, ny, nz = nx / n, ny / n, nz / n
    L = np.array([-0.45, -0.55, 0.7]); L = L / np.linalg.norm(L)
    dif = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1)
    H = L + np.array([0, 0, 1.0]); H = H / np.linalg.norm(H)
    spec = np.clip(nx * H[0] + ny * H[1] + nz * H[2], 0, 1) ** 38
    col = base[None, None, :] * (0.72 + 0.38 * dif[..., None]) + spec[..., None] * spec_k
    return np.clip(col, 0, 1)


def cream(hexc, seed):
    W, H = 1000, 440
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    u = x / W
    centre = H * 0.5 + np.sin(u * 2.4 + 0.9) * H * 0.07 - u * H * 0.05
    cap = np.where(u < 0.1, np.sqrt(np.clip(1 - ((0.1 - u) / 0.085) ** 2, 0, 1)), 1.0)
    prof = cap * (1.0 - 0.42 * np.clip((u - 0.25) / 0.75, 0, 1) ** 1.3)
    half = H * 0.27 * prof
    edge_n = noise((H, W), 22, seed) * H * 0.05 + noise((H, W), 3, seed + 9) * H * 0.006
    d = np.abs(y - centre + edge_n) / (half + 1e-3)
    body = np.clip(1.0 - d, 0, 1)
    stri = noise((H, W), (0.9, 55), seed + 1)
    breakup = np.clip((u - 0.5) / 0.45, 0, 1) ** 1.2
    streak = np.clip(0.5 + stri * 1.6, 0, 1)
    alpha = np.clip(body * 7, 0, 1) * (1 - breakup * (1 - streak) * 1.15) * (1 - 0.45 * breakup ** 2)
    alpha = np.clip(alpha, 0, 1)
    alpha *= np.clip((W * 0.985 - x) / (W * 0.08), 0, 1)
    ridge = np.exp(-((d - 0.82) ** 2) / 0.01) * 0.22 * (1 - breakup)
    height = gaussian_filter(body ** 0.5 * 0.55 + ridge + stri * 0.14 * (0.25 + breakup) + noise((H, W), 1.4, seed + 2) * 0.035, 1.6)
    rgb = shade(height, hexrgb(hexc), 0.22, 0.8)
    grain = np.random.default_rng(seed + 3).normal(0, 0.01, (H, W, 1)).astype(np.float32)
    rgb = np.clip(rgb + grain, 0, 1)
    a = gaussian_filter(alpha, 1.0)
    return rgb, a


def stroke(hexc, seed, kind):
    W, H = 1000, 300
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    u = x / W
    centre = H * 0.55 - np.sin(u * 2.6) * H * 0.12 + u * H * 0.05
    if kind == 'pencil':
        half = H * 0.07 * (0.5 + 0.5 * np.sin(np.clip(u, 0.02, 0.98) * np.pi) ** 0.4)
    else:
        half = H * 0.12 * (0.45 + 0.55 * np.sin(np.clip(u, 0.02, 0.98) * np.pi) ** 0.5)
    d = np.abs(y - centre + noise((H, W), 3, seed) * H * 0.02) / (half + 1e-3)
    fibres = noise((H, W), (0.6, 60), seed + 1)
    body = np.clip(1.0 - d, 0, 1)
    if kind == 'pencil':
        tex = np.clip(0.55 + fibres * 0.9 + noise((H, W), 0.7, seed + 2) * 0.5, 0, 1)
        alpha = np.clip(body * 4, 0, 1) * tex * 0.92
        height = gaussian_filter(body * 0.25 + tex * 0.15, 1.0)
        spec = 0.12
    else:
        tex = np.clip(0.7 + fibres * 0.8, 0, 1)
        alpha = np.clip(body * 5, 0, 1) * tex
        clumps = np.clip(noise((H, W), (1.5, 8), seed + 4), 0, 1) * body
        height = gaussian_filter(body * 0.5 + clumps * 0.6 + fibres * 0.2, 1.2)
        spec = 0.6
    alpha *= np.clip((x - W * 0.02) / (W * 0.08), 0, 1) * np.clip((W * 0.98 - x) / (W * 0.1), 0, 1)
    rgb = shade(height, hexrgb(hexc), spec, 1.4)
    return rgb, gaussian_filter(alpha, 0.7)


for pid, (kind, cols) in SHADES.items():
    for i, c in enumerate(cols):
        rgb, a = cream(c, 11 + i * 7) if kind == 'cream' else stroke(c, 21 + i * 5, kind)
        img = np.dstack([rgb, np.clip(a, 0, 1)])
        Image.fromarray((img * 255).astype(np.uint8), 'RGBA').save(os.path.join(OUT, f'{pid}-{i}.webp'), quality=88, method=6)
        print('wrote', pid, i)
