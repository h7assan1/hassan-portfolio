"""Case-study pages, share images and sitemap for the portfolio (never publishes).

    python -I tools/build_pages.py

For every project in projects.json (except SKIP):
  1. assets/images/og/<id>.jpg   light share image for WhatsApp / LinkedIn previews
  2. work/<id>.html              created only when missing; existing pages keep their text,
                                 only their og:image line is pointed to the light image
  3. sitemap.xml
"""
import json, os, re
from datetime import date
from html import escape
from PIL import Image

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://h7assan1.github.io/hassan-portfolio/'
SKIP = ('laguna-',)   # waiting for the restaurant's permission: no standalone page


def path(rel): return os.path.join(SITE, *rel.split('/'))
def read(rel):
    with open(path(rel), encoding='utf-8-sig') as f: return f.read()
def write(rel, text):
    os.makedirs(os.path.dirname(path(rel)), exist_ok=True)
    with open(path(rel), 'w', encoding='utf-8', newline='\n') as f: f.write(text)


def share_image(src, dst):
    if os.path.exists(path(dst)) and os.path.getmtime(path(dst)) >= os.path.getmtime(path(src)): return
    im = Image.open(path(src))
    if im.mode != 'RGB':
        rgba = im.convert('RGBA'); im = Image.new('RGB', im.size, (9, 9, 11)); im.paste(rgba, mask=rgba.split()[3])
    im.thumbnail((1200, 1200), Image.LANCZOS)
    os.makedirs(os.path.dirname(path(dst)), exist_ok=True)
    for q in (84, 76, 68, 58):
        im.save(path(dst), 'JPEG', quality=q, optimize=True, progressive=True)
        if os.path.getsize(path(dst)) < 290_000: break


def page(p, css, img, og):
    e = lambda s: escape(s, quote=True)
    t, desc, case, url = p['title']['en'], p['desc']['en'], p.get('case') or {}, f"{BASE}work/{p['id']}.html"
    both = p['image'].get('en') and p['image'].get('ar') and p['image']['en'] != p['image']['ar']
    rows = [(k, case[f]['en']) for k, f in (('Problem', 'problem'), ('Solution', 'idea')) if (case.get(f) or {}).get('en')]
    rows.append(('Versions', 'Arabic and English.') if both else ('Format', p['format']))
    dl = '\n'.join(f'<div><dt>{k}</dt><dd>{e(v)}</dd></div>' for k, v in rows)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(t)} | Hassan Kurdi</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:title" content="{e(t)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{BASE}{og}">
<meta property="og:url" content="{url}">
<meta name="twitter:card" content="summary_large_image">
{css}
</head>
<body>
<main>
<p class="k">Case study · {e(p['format'])}</p>
<h1>{e(t)}</h1>
<p class="lead">{e(desc)}</p>
<figure><img src="../{img}" alt="{e(t)}"></figure>
<dl>
{dl}
</dl>
<div class="cta">
<a class="btn btn--light" href="../#work">See the full portfolio</a>
<a class="btn" href="https://contra.com/hassan_mohammed_snqlu1hi" target="_blank" rel="noopener">Hire me on Contra</a>
</div>
</main>
</body>
</html>
'''


def main():
    projects = json.loads(read('projects.json'))['projects']
    css = re.search(r'<style>.*?</style>', read('work/rukn-armchair-64.html'), re.S).group(0)
    made, urls = [], [BASE, BASE + 'games.html']
    for p in projects:
        if p['id'].startswith(SKIP): continue
        img = p['image'].get('en') or p['image'].get('ar')
        webp = 'assets/images/webp/' + os.path.splitext(os.path.basename(img))[0] + '.webp'
        og, rel = f"assets/images/og/{p['id']}.jpg", f"work/{p['id']}.html"
        share_image(img, og)
        if os.path.exists(path(rel)):
            old = read(rel); new = re.sub(r'(<meta property="og:image" content=")[^"]*', r'\g<1>' + BASE + og, old)
            if new != old: write(rel, new)
        else:
            write(rel, page(p, css, webp if os.path.exists(path(webp)) else img, og)); made.append(p['id'])
        urls.append(BASE + rel)
    body = ''.join(f'  <url><loc>{u}</loc><lastmod>{date.today()}</lastmod></url>\n' for u in urls)
    write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + '</urlset>\n')
    print(f'new pages: {len(made)}', *made, f'sitemap urls: {len(urls)}', sep='\n')


if __name__ == '__main__':
    main()
