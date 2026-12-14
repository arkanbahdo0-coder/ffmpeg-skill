#!/usr/bin/env python3
"""Poly Haven (alles CC0) suchen und laden – Texturen, HDRIs, Modelle. Trägt jeden Download in CREDITS.json ein.

  python3 tools/polyhaven.py search textures rock            # Namen + Kategorien
  python3 tools/polyhaven.py search hdris skies
  python3 tools/polyhaven.py get red_laterite_soil_stones --res 2k --out engine-ink/assets/ph --credits engine-ink/films/<slug>/CREDITS.json
  python3 tools/polyhaven.py get kloofendal_48d_partly_cloudy --res 2k --out ...   (HDRI -> .hdr)

Texturen: lädt diffuse, nor_gl, rough, arm/ao, disp (jpg/png) falls vorhanden; HDRIs: .hdr; Modelle: .gltf inkl. Dateien.
"""
import argparse, json, os, sys, urllib.request

API = 'https://api.polyhaven.com'
UA = {'User-Agent': 'blob-world-shorts/1.0'}


def get(url):
    return json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60))


def dl(url, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=300) as r, open(path, 'wb') as f:
        f.write(r.read())
    return path


def search(kind, cat):
    d = get(f'{API}/assets?t={kind}' + (f'&c={cat}' if cat else ''))
    for k, v in sorted(d.items(), key=lambda kv: -kv[1].get('download_count', 0))[:40]:
        print(f"{k:40s} {', '.join(v.get('categories', []))[:70]}")
    print(len(d), 'Treffer')


def fetch(asset, res, out, credits):
    info = get(f'{API}/info/{asset}')
    files = get(f'{API}/files/{asset}')
    kind = {0: 'hdri', 1: 'texture', 2: 'model'}.get(info.get('type'), '?')
    got = []
    d = os.path.join(out, asset)
    if kind == 'hdri':
        f = files['hdri'][res]['hdr']; got.append(dl(f['url'], os.path.join(d, os.path.basename(f['url']))))
    elif kind == 'texture':
        for m in ('Diffuse', 'nor_gl', 'Rough', 'arm', 'AO', 'Displacement'):
            if m in files and res in files[m]:
                fm = files[m][res]; f = fm.get('jpg') or fm.get('png')
                got.append(dl(f['url'], os.path.join(d, os.path.basename(f['url']))))
    elif kind == 'model':
        g = files['gltf'][res]['gltf']
        got.append(dl(g['url'], os.path.join(d, os.path.basename(g['url']))))
        for rel, inc in g.get('include', {}).items():
            got.append(dl(inc['url'], os.path.join(d, rel)))
    print(json.dumps({'asset': asset, 'type': kind, 'files': got}, indent=1))
    if credits:
        c = json.load(open(credits)) if os.path.exists(credits) else []
        c = [x for x in c if x.get('id') != asset]
        c.append({'id': asset, 'name': info.get('name'), 'source': 'Poly Haven', 'url': f'https://polyhaven.com/a/{asset}',
                  'license': 'CC0', 'authors': list(info.get('authors', {}).keys()), 'type': kind})
        os.makedirs(os.path.dirname(credits) or '.', exist_ok=True)
        json.dump(c, open(credits, 'w'), indent=1, ensure_ascii=False)


ap = argparse.ArgumentParser()
sp = ap.add_subparsers(dest='cmd', required=True)
s = sp.add_parser('search'); s.add_argument('kind', choices=['textures', 'hdris', 'models']); s.add_argument('cat', nargs='?')
g = sp.add_parser('get'); g.add_argument('asset'); g.add_argument('--res', default='2k'); g.add_argument('--out', default='assets/polyhaven'); g.add_argument('--credits')
a = ap.parse_args()
search(a.kind, a.cat) if a.cmd == 'search' else fetch(a.asset, a.res, a.out, a.credits)
