"""Erzeugt WebP-Bilder in mehreren Breiten für site/assets/img aus den Originalen in archive/."""
import pathlib
from PIL import Image
M = 'archive/media/'; MI = 'archive/mirror/lovinoelektro.ch/wp-content/uploads/'
out = pathlib.Path('site/assets/img')
# name: (quelle, breiten, seitenverhältnis oder None)
JOBS = {
 'servicewagen': (M+'2019/03/slide_03_lieferwagen.jpg', [640, 1140], None),
 'planung': (M+'2019/03/slide_02_planung.jpg', [640, 1140], None),
 'schalter': (M+'2019/03/slide_05_schalter_montage.jpg', [480, 640], (4, 3)),
 'verteilung': (M+'2022/05/Ersetzen-von-Verteilungen-durch-Lovino-Elektro-09.jpg', [480, 640], (4, 3)),
 'notlicht': (M+'2022/05/Zentral-Notlichtsystem-01.jpg', [480, 640], (4, 3)),
 'kamera': (M+'2019/03/Videoueberwachung_1a.png', [424], None),
 'ref-verteilung-neu': (M+'2022/05/Ersetzen-von-Verteilungen-durch-Lovino-Elektro-01.jpg', [480, 800], None),
 'ref-ladestation': (M+'2022/05/Auto-Ladestation-ABB-11KW.jpg', [480, 800], None),
 'ref-neubau-mfh': (M+'2022/05/Neubau-Mehrfamilienhaus-mit-Lovino-Elektro-02.jpg', [480, 800], None),
 'ref-dachgeschoss': (M+'2022/05/LED-Beleuchtung-Dachgeschoss-Greuter-Leuchten-03.jpg', [480, 800], None),
 'ref-japangarten': (M+'2022/05/Haus-mit-japanischem-Garten-Greuter-Leuchten-und-Staub-Designlight-05.jpg', [480, 800], None),
 'ref-garage': (M+'2022/05/LED-Beleuchtung-RGB-Garage-Violett-mit-Auto.jpg', [480, 800], None),
 'ref-wbg': (M+'2019/03/WBG_Technik_1a.png', [565], None),
 'ref-legionaerspfad': (M+'2019/03/Legionaerspfad_3a.png', [565], None),
 'team-daniele': (M+'2019/03/daniele_lovino_500_rund_portrait.png', [160, 320], (1, 1)),
 'team-simone': (MI+'2019/03/simone_lovino_500_rund_portrait.png', [320], (1, 1)),
 'team-christine': (MI+'2019/03/christine_lovino_500_rund_portrait.png', [320], (1, 1)),
 'team-daniel': (MI+'2019/03/daniel_frei_500_rund_portrait.png', [160, 320], (1, 1)),
 'team-patrizio': (M+'2022/03/Menini-Patrizio.png', [160, 320], (1, 1)),
 'team-mert': (M+'2025/08/Mert-Guer.jpg', [300], (1, 1)),
}
# Fotos mit viel Detail stärker komprimieren (Erstlast unter 250 KB)
Q = {'verteilung': 50, 'notlicht': 50}
def crop(im, ratio):
    if not ratio: return im
    w, h = im.size; tr = ratio[0] / ratio[1]
    if w / h > tr: nw = int(h * tr); return im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    nh = int(w / tr); return im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
for name, (src, widths, ratio) in JOBS.items():
    im = Image.open(src)
    if im.mode in ('P', 'LA', 'RGBA'):
        bg = Image.new('RGB', im.size, (242, 242, 240)); im = im.convert('RGBA'); bg.paste(im, mask=im.split()[3]); im = bg
    im = crop(im.convert('RGB'), ratio)
    for w in widths:
        w2 = min(w, im.width); r = im.resize((w2, round(im.height * w2 / im.width)), Image.LANCZOS)
        r.save(out / f'{name}-{w}.webp', 'WEBP', quality=Q.get(name, 62), method=6)
        print(f'{name}-{w}.webp', r.size, (out / f"{name}-{w}.webp").stat().st_size // 1024, 'KB')
