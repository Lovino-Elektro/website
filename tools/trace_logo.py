"""Vektorisiert das Lovino-Logo (ohne «30 Jahre»-Badge) aus dem Original-PNG in SVG."""
import sys, numpy as np, potrace
from PIL import Image
src, outdir = sys.argv[1], sys.argv[2]
im = np.array(Image.open(src).convert('RGBA')).astype(int)
yy, xx = np.mgrid[:im.shape[0], :im.shape[1]]
im[(xx - 2135) ** 2 + (yy - 422) ** 2 < 428 ** 2] = 0   # Kreis-Badge «30 Jahre» entfernen
r, g, b, a = im[..., 0], im[..., 1], im[..., 2], im[..., 3]
orange = (a > 128) & (r > 190) & (g < 150) & (b < 90)
grey = (a > 128) & ~orange & (abs(r - g) < 25) & (abs(g - b) < 25) & (r < 200)
ys, xs = np.where(orange | grey); y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
pad = 8
def trace(mask):
    m = np.pad(mask[y0:y1 + 1, x0:x1 + 1], pad)
    path = potrace.Bitmap(~m).trace(turdsize=20, alphamax=1.0, opticurve=True, opttolerance=0.3)
    d = []
    for c in path:
        s = c.start_point; d.append(f'M{s.x:.0f} {s.y:.0f}')
        for seg in c.segments:
            if seg.is_corner: d.append(f'L{seg.c.x:.0f} {seg.c.y:.0f}L{seg.end_point.x:.0f} {seg.end_point.y:.0f}')
            else: d.append(f'C{seg.c1.x:.0f} {seg.c1.y:.0f} {seg.c2.x:.0f} {seg.c2.y:.0f} {seg.end_point.x:.0f} {seg.end_point.y:.0f}')
        d.append('Z')
    return ''.join(d)
W, H = x1 - x0 + 1 + 2 * pad, y1 - y0 + 1 + 2 * pad
dg, do = trace(grey), trace(orange)
for name, gc in (('logo.svg', '#666666'), ('logo-weiss.svg', '#FFFFFF')):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-labelledby="t">'
           f'<title id="t">Lovino Elektro</title><path fill="{gc}" fill-rule="evenodd" d="{dg}"/>'
           f'<path fill="#FF4D00" fill-rule="evenodd" d="{do}"/></svg>')
    open(f'{outdir}/{name}', 'w').write(svg)
print('viewBox', W, H)
