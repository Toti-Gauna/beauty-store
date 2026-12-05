"""Remove CSS selectors whose classes appear nowhere in the source (templates, JS, TS).

Conservative: a class counts as used if its name appears as a word anywhere in src/ outside the
stylesheets, including inside strings that build class names. Rules without class selectors stay.
Run: python3 scripts/prune-css.py [--write]
"""
import re, sys, glob, os

words = set()
for f in glob.glob('src/**/*', recursive=True) + glob.glob('*.html'):
    if os.path.isdir(f) or f.endswith('.css'): continue
    try: words |= set(re.findall(r'[A-Za-z_][\w-]*', open(f, encoding='utf8').read()))
    except UnicodeDecodeError: pass

# class names built in code from a literal prefix, like 'v-' + variant or 'st-' + stage
prefixes = set()
for f in glob.glob('src/**/*.js', recursive=True) + glob.glob('src/**/*.ts', recursive=True):
    prefixes |= set(re.findall(r"([A-Za-z][\w-]*-)['\"`]\s*\+", open(f, encoding='utf8').read()))
    prefixes |= set(re.findall(r"([A-Za-z][\w-]*-)\$\{", open(f, encoding='utf8').read()))

def known(c):
    return c in words or any(c.startswith(p) and len(c) > len(p) for p in prefixes)

def used(sel):
    sel = re.sub(r':not\([^)]*\)', '', re.sub(r'url\([^)]*\)', '', sel))
    cls = re.findall(r'\.([A-Za-z_][\w-]*)', sel)
    return all(known(c) for c in cls)

def prune(css):
    out, i, removed, n = [], 0, 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0: out.append(css[i:]); break
        head = css[i:j]
        # find the matching close brace
        d, k = 0, j
        while k < n:
            if css[k] == '{': d += 1
            elif css[k] == '}':
                d -= 1
                if d == 0: break
            k += 1
        body = css[j + 1:k]
        h = head.strip()
        if h.startswith('@media') or h.startswith('@supports'):
            inner, r = prune(body)
            removed += r
            if inner.strip(): out.append(head + '{' + inner + '}')
            else: removed += 0
        elif h.startswith('@'):
            out.append(head + '{' + body + '}')
        else:
            sels = [s for s in h.split(',')]
            keep = [s for s in sels if used(s)]
            if keep:
                lead = head[:len(head) - len(head.lstrip())]
                out.append(lead + ','.join(keep) + '{' + body + '}')
                removed += len(sels) - len(keep)
            else:
                removed += len(sels)
        i = k + 1
    return ''.join(out), removed

total = 0
for f in sorted(glob.glob('src/styles/*.css')):
    css = open(f, encoding='utf8').read()
    new, r = prune(css)
    total += r
    print(f'{f}: {r} selectors unused, {len(css)} → {len(new)} bytes')
    if '--write' in sys.argv: open(f, 'w', encoding='utf8').write(new)
print('total unused selectors:', total)
