#!/usr/bin/env python3
"""Monta a apresentação HTML a partir do template e das partes geradas.

Uso:
  python build_deck.py --slides slides.html --out apresentacao.html \
      [--anims anims.js] [--labs labs.js] [--macros macros.json] \
      [--title "Título"] [--cdn]

- slides.html : as <section class="slide"> em ordem (sem <html>/<body>).
- anims.js    : entradas do objeto ANIMS, ex.  nome:{dur:6,setup(r){..},draw(s,t){..}},
- labs.js     : entradas do objeto LABS,  ex.  nome:{setup(r){..},frame(st,dt){..}},
- macros.json : macros do preâmbulo LaTeX no formato do KaTeX.

Por padrão o KaTeX (JS, CSS e fontes woff2) é embutido no arquivo, para que a
apresentação funcione offline. O KaTeX é procurado em node_modules; se não
estiver lá, o script tenta `npm install katex@0.16.9`. Com --cdn (ou se o npm
falhar) o arquivo carrega o KaTeX do cdnjs.
"""
import argparse, base64, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
TEMPLATE = os.path.join(HERE, '..', 'assets', 'template.html')
KVER = '0.16.9'
CDN = f'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/{KVER}/'


def find_katex():
    cands = [os.path.join(os.getcwd(), 'node_modules', 'katex', 'dist'),
             '/tmp/katex-build/node_modules/katex/dist']
    for c in cands:
        if os.path.exists(os.path.join(c, 'katex.min.js')):
            return c
    try:
        os.makedirs('/tmp/katex-build', exist_ok=True)
        subprocess.run(['npm', 'install', f'katex@{KVER}', '--prefix', '/tmp/katex-build'],
                       check=True, capture_output=True, timeout=180)
        c = cands[1]
        if os.path.exists(os.path.join(c, 'katex.min.js')):
            return c
    except Exception as e:  # noqa: BLE001
        print('Aviso: não foi possível instalar o KaTeX via npm:', e, file=sys.stderr)
    return None


def katex_inline(d):
    css = open(os.path.join(d, 'katex.min.css')).read()

    def rep(m):
        w = re.search(r'url\((fonts/[^)]+\.woff2)\) format\("woff2"\)', m.group(1))
        data = base64.b64encode(open(os.path.join(d, w.group(1)), 'rb').read()).decode()
        return 'src:url(data:font/woff2;base64,' + data + ') format("woff2")'
    css = re.sub(r'src:([^;}]+)', rep, css)
    js = open(os.path.join(d, 'katex.min.js')).read().replace('</script', '<\\/script')
    ar = open(os.path.join(d, 'contrib', 'auto-render.min.js')).read().replace('</script', '<\\/script')
    return (f'<style>/* KaTeX {KVER} (MIT) */\n{css}</style>',
            f'<script>/* KaTeX {KVER} (MIT) */\n{js}</script>\n<script>{ar}</script>')


def katex_cdn():
    return (f'<link rel="stylesheet" href="{CDN}katex.min.css">',
            f'<script src="{CDN}katex.min.js"></script>\n<script src="{CDN}contrib/auto-render.min.js"></script>')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--slides', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--anims')
    ap.add_argument('--labs')
    ap.add_argument('--macros')
    ap.add_argument('--title', default='Apresentação')
    ap.add_argument('--cdn', action='store_true')
    a = ap.parse_args()

    t = open(TEMPLATE).read()
    rd = lambda p: open(p).read() if p else ''
    macros = rd(a.macros).strip() or '{}'
    json.loads(macros)  # valida
    if a.cdn:
        kcss, kjs = katex_cdn()
    else:
        d = find_katex()
        kcss, kjs = katex_inline(d) if d else katex_cdn()
        if not d:
            print('Aviso: usando KaTeX via CDN (a apresentação precisará de internet).', file=sys.stderr)

    t = t.replace('<!--__KATEX_CSS__-->', kcss).replace('<!--__KATEX_JS__-->', kjs)
    t = t.replace('<!--__SLIDES__-->', rd(a.slides))
    t = t.replace('/*__ANIMS__*/', rd(a.anims).strip().rstrip(','))
    t = t.replace('/*__LABS__*/', rd(a.labs).strip().rstrip(','))
    t = t.replace('/*__MACROS__*/{}', macros)
    title = a.title.replace('&', '&amp;').replace('<', '&lt;')
    t = t.replace('<title>__TITLE__</title>', f'<title>{title}</title>')
    left = [p for p in ('__SLIDES__', '__ANIMS__', '__LABS__', '__MACROS__', '__KATEX') if p in t]
    if left:
        sys.exit('Placeholders não substituídos: ' + ', '.join(left))
    open(a.out, 'w').write(t)
    n = len(re.findall(r'<section class="slide', t))
    print(f'OK: {a.out} ({len(t)//1024} KB, {n} slides)')


if __name__ == '__main__':
    main()
