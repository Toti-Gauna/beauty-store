#!/usr/bin/env python3
"""One-time import of the Design canvas artboards (Design Component pages, *.dc.html) into the site.

Each artboard becomes two modules in src/dc/: <Name>.html (the markup template) and <Name>.js (its logic class,
registered with the runtime in src/runtime/dc.ts). Uploaded asset ids are mapped to files in public/assets, and links
between artboards become links between pages. After the import, src/ is the source of truth.

usage: python3 scripts/import-canvas.py <canvas project dir> <blobs.json>
"""
import json, os, re, sys

SRC, BLOBS = sys.argv[1], sys.argv[2]
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'dc')
SKIP = re.compile(r'(-Mobile|^Cart|^Checkout)\.dc\.html$')
PAGES = {'Main': 'index.html', 'Shop': 'shop.html', 'Cart': 'cart.html', 'Checkout': 'checkout.html', 'Product': 'product.html',
         'Account': 'account.html', 'Advisor': 'help.html', 'Club': 'club.html', 'Admin': 'ops.html',
         'Game-Ninja': 'play-ninja.html', 'Game-Match': 'play-match.html', 'Game-Scratch': 'play-scratch.html',
         'Game-LashLift': 'play-lift.html', 'Game-ShadeDrop': 'play-drop.html'}

b = json.load(open(BLOBS))
ids = {}
for k, v in b['img'].items(): ids[v.split('/')[-1]] = 'assets/img/%s.webp' % k
for k, v in b['spin'].items(): ids[v.split('/')[-1]] = 'assets/spin/%s.webp' % k
ids[b['anatomy'].split('/')[-1]] = 'assets/spin/anatomy.webp'

def assets(s):
    s = re.sub(r'/_blob/([0-9a-f]{32})', lambda m: ids.get(m.group(1), m.group(0)), s)
    s = re.sub(r"'/_blob/'", "''", s)
    return re.sub(r"(?<![0-9a-f/])([0-9a-f]{32})(?![0-9a-f])", lambda m: ids.get(m.group(1), m.group(1)), s)

def links(s):
    return re.sub(r'([A-Za-z-]+)\.dc\.html', lambda m: PAGES.get(m.group(1), m.group(0)), s)

css = []
for f in sorted(os.listdir(SRC)):
    if not f.endswith('.dc.html') or SKIP.search(f): continue
    name = f[:-8]
    s = open(os.path.join(SRC, f)).read()
    body = re.search(r'<x-dc>(.*)</x-dc>', s, re.S).group(1)
    helmet = re.search(r'<helmet>(.*?)</helmet>', body, re.S)
    if helmet:
        for st in re.findall(r'<style>(.*?)</style>', helmet.group(1), re.S):
            st = re.sub(r'(^|\n)\s*body\{[^}]*\}', r'\1', st)
            st = re.sub(r'(^|\n|\})a\{color:inherit[^}]*\}a:hover\{[^}]*\}', r'\1', st)
            st = st.replace('body{margin:0}', '').replace('body{margin:0;background:#140c16}a{color:inherit;text-decoration:none}a:hover{color:inherit}', '')
            if st.strip(): css.append('/* %s */\n%s\n' % (name, st.strip()))
        body = body[:helmet.start()] + body[helmet.end():]
    m = re.search(r"<script type=\"text/x-dc\" data-dc-script data-props='(.*?)'>(.*?)</script>", s, re.S)
    props = json.loads(m.group(1))
    defaults = {k: v['default'] for k, v in props.items() if not k.startswith('$') and isinstance(v, dict) and 'default' in v}
    logic = m.group(2).strip()
    open(os.path.join(OUT, name + '.html'), 'w').write(links(assets(body.strip())) + '\n')
    mod = "/* Imported from the design canvas artboard %s. */\n/* eslint-disable */\nimport { DCLogic, define } from '../runtime/dc';\nimport tpl from './%s.html?raw';\n\n%s\n\nexport default define('%s', tpl, Component, %s);\n" % (f, name, links(assets(logic)), name, json.dumps(json.loads(assets(json.dumps(defaults)))))
    open(os.path.join(OUT, name + '.js'), 'w').write(mod)
    print('imported', name)
open(os.path.join(OUT, '..', 'styles', 'components.css'), 'w').write('/* Component styles imported from the canvas artboards. */\n' + '\n'.join(css))
