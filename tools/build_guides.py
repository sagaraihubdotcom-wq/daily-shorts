"""Build the public guide hub (docs/index.html, served by GitHub Pages) from guides/*.json.
Each guide: {"date","slug","title","what","why","steps":[...],"links":[{"label","url"}],"note","sources":[...]}
Newest first; each guide has an anchor #<slug> so a DM or comment can link straight to it."""
import json, html, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
gs = sorted((json.loads(p.read_text()) for p in (R / 'guides').glob('*.json')), key=lambda g: g['date'] + g['slug'], reverse=True)
e = html.escape
cards = []
for g in gs:
    steps = ''.join(f'<li>{e(s)}</li>' for s in g.get('steps', []))
    links = ''.join(f'<a class="btn" href="{e(l["url"])}" target="_blank" rel="noopener">{e(l["label"])} ↗</a>' for l in g.get('links', []))
    src = ''.join(f'<li>{e(s)}</li>' for s in g.get('sources', []))
    cards.append(f'''<article id="{e(g['slug'])}"><div class="meta">{e(g['date'])}</div><h2>{e(g['title'])}</h2>
<p class="what">{e(g.get('what',''))}</p>{f'<p><b>Kyun zaroori:</b> {e(g["why"])}</p>' if g.get('why') else ''}
{f'<h3>Step by step</h3><ol>{steps}</ol>' if steps else ''}{f'<div class="links">{links}</div>' if links else ''}
{f'<p class="note">{e(g["note"])}</p>' if g.get('note') else ''}{f'<details><summary>Sources</summary><ul>{src}</ul></details>' if src else ''}</article>''')
page = f'''<!doctype html><html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sagar Ai Hub · Guides</title><style>
body{{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#F4F5F9;color:#0E1020}}
header{{background:#2B34EE;color:#fff;padding:28px 20px}}header h1{{margin:0;font-size:26px}}header p{{margin:6px 0 0;opacity:.85}}
main{{max-width:720px;margin:0 auto;padding:16px}}article{{background:#fff;border-radius:16px;padding:18px 20px;margin:14px 0;box-shadow:0 6px 20px rgba(20,24,70,.08)}}
.meta{{font:600 12px ui-monospace,monospace;color:#A2A7B8;letter-spacing:1px}}h2{{margin:6px 0 8px;font-size:21px}}h3{{font-size:15px;margin:14px 0 6px}}
.what{{color:#444}}ol{{padding-left:20px}}li{{margin:5px 0}}.btn{{display:inline-block;background:#2B34EE;color:#fff;text-decoration:none;padding:9px 14px;border-radius:999px;margin:6px 8px 0 0;font-weight:600}}
.note{{font-size:13px;color:#666}}details{{font-size:13px;color:#666;margin-top:10px}}</style></head><body>
<header><h1>Sagar Ai Hub · Guides</h1><p>Har reel ka setup, steps aur links. Instagram @i.mrsagar</p></header><main>{''.join(cards) or '<p>Jaldi aa raha hai.</p>'}</main></body></html>'''
(R / 'docs').mkdir(exist_ok=True); (R / 'docs/index.html').write_text(page); (R / 'docs/.nojekyll').write_text('')
print(f'docs/index.html: {len(gs)} guides')
