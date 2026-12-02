#!/usr/bin/env python3
"""Verifica a apresentação gerada no Chromium headless (Playwright).

Uso:  python check_deck.py apresentacao.html [--shots pasta] [--wait 2.5]

Relata:
- erros de JavaScript na página;
- slides de conteúdo cuja fonte precisou encolher muito (< 18px) ou que ainda transbordam;
- slides animados/interativos cujo conteúdo passa da área do slide;
- fórmulas com erro de KaTeX (.katex-error).
Com --shots, salva uma captura de cada slide animado/interativo e uma folha de contato
(contato.png) para revisão visual. Também testa a navegação, o menu e a velocidade.
"""
import argparse, os, sys

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit('Instale o Playwright: pip install playwright --break-system-packages && playwright install chromium')

ap = argparse.ArgumentParser()
ap.add_argument('html')
ap.add_argument('--shots')
ap.add_argument('--wait', type=float, default=2.5)
a = ap.parse_args()
url = 'file://' + os.path.abspath(a.html)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1600, 'height': 900})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(url)
    pg.wait_for_timeout(1500)
    info = pg.evaluate("""() => {
      const S=[...document.querySelectorAll('.slide')];
      const out={n:S.length,shrunk:[],overflow:[],animOverflow:[],katexErr:[]};
      S.forEach((s,i)=>{
        const t=s.dataset.title||s.dataset.sec||'';
        if(s.querySelector('.katex-error'))out.katexErr.push([i+1,t]);
        const b=s.querySelector('.body'),inn=s.querySelector('.in');
        if(b&&inn&&!s.classList.contains('anim')){
          const fs=parseFloat(b.style.fontSize||'25');
          const cs=getComputedStyle(b),avail=b.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
          if(fs<18)out.shrunk.push([i+1,t,fs]);
          if(inn.scrollHeight>avail+2)out.overflow.push([i+1,t]);
        }
        if(b&&s.classList.contains('anim')){
          const br=s.getBoundingClientRect();
          const bad=[...b.querySelectorAll('*')].some(el=>{if(el.closest('.katex-mathml'))return false;const r=el.getBoundingClientRect();return r.width>0&&(r.right>br.right+1||r.bottom>br.bottom+1);});
          if(bad)out.animOverflow.push([i+1,t]);
        }
      });
      return out;}""")
    print(f"Slides: {info['n']}")
    for k, lbl in [('katexErr', 'Fórmulas com erro de KaTeX'), ('overflow', 'Slides que ainda transbordam'),
                   ('shrunk', 'Slides com fonte < 18px (considere dividir)'), ('animOverflow', 'Slides animados com conteúdo fora da área')]:
        if info[k]:
            print(lbl + ':')
            for x in info[k]:
                print('  ', *x)
    # navegação e controles
    pg.keyboard.press('End'); pg.wait_for_timeout(200)
    last = pg.inner_text('#count')
    pg.keyboard.press('Home'); pg.keyboard.press('m'); pg.keyboard.press('+')
    closed = pg.evaluate("document.getElementById('app').classList.contains('closed')")
    print('Navegação até o fim:', last.replace('\n', ' '), '| menu alterna:', 'ok' if closed is not None else '?',
          '| velocidade:', pg.inner_text('#speedv'))
    pg.keyboard.press('m'); pg.keyboard.press('-')
    if a.shots:
        os.makedirs(a.shots, exist_ok=True)
        idx = pg.evaluate("[...document.querySelectorAll('.slide')].map((s,i)=>(s.dataset.anim||s.dataset.lab)?i+1:0).filter(Boolean)")
        files = []
        for i in idx:
            pg.evaluate(f"document.querySelectorAll('#mlist button')[{i-1}].click()")
            pg.wait_for_timeout(int(a.wait * 1000))
            f = os.path.join(a.shots, f'slide{i:03d}.png')
            pg.locator('#stage').screenshot(path=f)
            files.append(f)
        try:
            from PIL import Image
            if files:
                ims = [Image.open(f).resize((480, 270)) for f in files]
                cols = 3; rows = (len(ims) + cols - 1) // cols
                sheet = Image.new('RGB', (480 * cols, 270 * rows), 'white')
                for k, im in enumerate(ims):
                    sheet.paste(im, ((k % cols) * 480, (k // cols) * 270))
                sheet.save(os.path.join(a.shots, 'contato.png'))
                print('Folha de contato:', os.path.join(a.shots, 'contato.png'))
        except ImportError:
            pass
    print('Erros de JavaScript:', errs if errs else 'nenhum')
    b.close()
    sys.exit(1 if errs or info['katexErr'] or info['overflow'] else 0)
