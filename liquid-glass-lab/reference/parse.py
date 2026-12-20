import sys, json, glob, xml.etree.ElementTree as ET
SCALE = 2.625
def dp(v): return round(v / SCALE, 1)
def walk(n, depth=0, out=None):
    for c in n:
        if c.tag != 'node': continue
        txt = (c.get('text') or '').strip()
        desc = (c.get('content-desc') or '').strip()
        label = txt or desc
        b = c.get('bounds') or ''
        if label or c.get('clickable') == 'true':
            x0, y0, x1, y1 = [int(v) for v in b.replace('][', ',').strip('[]').split(',')]
            out.append({
                'd': depth, 'label': label, 'cls': c.get('class', '').split('.')[-1],
                'click': c.get('clickable') == 'true', 'scroll': c.get('scrollable') == 'true',
                'px': [x0, y0, x1, y1],
                'dp': [dp(x0), dp(y0), dp(x1), dp(y1)],
                'dp_wh': [dp(x1 - x0), dp(y1 - y0)]
            })
        walk(c, depth + 1, out)
    return out
rows = {}
for f in sorted(glob.glob('semantics-*.xml')):
    t = ET.parse(f); r = t.getroot()
    rows[f] = walk(r, 0, [])
json.dump(rows, open('layout.json', 'w'), indent=1, ensure_ascii=False)
for f, r in rows.items():
    print('=' * 78); print(f, '-', len(r), 'elementi')
    for e in r:
        if e['label']:
            print('  ' * min(e['d'], 4) + f"{e['label'][:46]:48s} dp={e['dp']} wh={e['dp_wh']}")
