"""Extrahiert Seiten und Beiträge aus dem WP-REST-API-Export nach content/ (Markdown + JSON-Inventar)."""
import json, re, sys, pathlib
from bs4 import BeautifulSoup
from markdownify import markdownify as md

root = pathlib.Path(sys.argv[1])          # archive/
out = pathlib.Path(sys.argv[2])           # content/
api = root / 'api'
media = {m['id']: m for m in json.load(open(api/'media_1.json'))}
cats = {c['id']: c['name'] for c in json.load(open(api/'categories_1.json'))}

def clean(html):
    soup = BeautifulSoup(html, 'html.parser')
    for t in soup(['script', 'style', 'noscript']): t.decompose()
    imgs = []
    for i in soup.find_all('img'):
        src = i.get('data-src') or i.get('src') or ''
        src = re.sub(r'-\d+x\d+(?=\.\w+$)', '', src)   # Originalgrösse statt Thumbnail
        if src and src not in imgs: imgs.append(src)
    for a in soup.find_all('a', href=True):
        if a['href'].lower().endswith(('.jpg', '.jpeg', '.png', '.webp')) and a['href'] not in imgs:
            imgs.append(a['href'])
    text = md(str(soup), heading_style='ATX', strip=['img'])
    text = re.sub(r'\n\s*\n\s*\n+', '\n\n', text).strip()
    return text, imgs

inv = {'source': 'https://lovinoelektro.ch/', 'cms': 'WordPress + Elementor Pro', 'pages': [], 'projects': []}
for kind, f in (('pages', 'pages_1.json'), ('projects', 'posts_1.json')):
    d = out / kind; d.mkdir(parents=True, exist_ok=True)
    for x in json.load(open(api/f)):
        text, imgs = clean(x['content']['rendered'])
        feat = media.get(x.get('featured_media'), {}).get('source_url')
        item = {
            'id': x['id'], 'slug': x['slug'], 'title': BeautifulSoup(x['title']['rendered'], 'html.parser').get_text(),
            'url': x['link'], 'date': x['date'], 'modified': x['modified'],
            'categories': [cats[c] for c in x.get('categories', [])],
            'featured_image': feat, 'images': imgs, 'words': len(text.split()),
        }
        inv[kind].append(item)
        fm = '\n'.join(f'{k}: {json.dumps(v, ensure_ascii=False)}' for k, v in item.items() if k != 'images')
        (d / f"{x['slug']}.md").write_text(f"---\n{fm}\n---\n\n{text}\n\n## Bilder\n\n" + '\n'.join(f'- {i}' for i in imgs) + '\n')
inv['media_count'] = len(media)
inv['media'] = [{'id': m['id'], 'url': m['source_url'], 'mime': m['mime_type'], 'alt': m.get('alt_text', ''),
                 'w': m.get('media_details', {}).get('width'), 'h': m.get('media_details', {}).get('height')} for m in media.values()]
(out / 'inventory.json').write_text(json.dumps(inv, ensure_ascii=False, indent=2))
for k in ('pages', 'projects'):
    for i in inv[k]: print(k, i['slug'], i['words'], 'Wörter', len(i['images']), 'Bilder', i['categories'])
