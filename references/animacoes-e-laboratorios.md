# Animações e laboratórios interativos

O motor do template tem dois registros: `ANIMS` (animações com linha do tempo, que tocam em laço) e `LABS` (slides interativos, controlados pelo público). Os exemplos completos da apresentação de Álgebra Linear estão em `assets/exemplo/anims.js` e `assets/exemplo/labs.js`; copie e adapte em vez de começar do zero.

## Sumário
1. Marcação de um slide animado
2. API de `ANIMS`
3. API de `LABS`
4. Utilitários disponíveis
5. Catálogo de ideias por assunto
6. Armadilhas já encontradas

## 1. Marcação de um slide animado

```html
<section class="slide anim" data-anim="matvec" data-title="Ax como soma de colunas">
  <header class="ft">$A\vet{x}$ construído com as colunas<span class="chip">exemplo animado</span></header>
  <div class="body"><div class="ag">
    <div class="sb"><canvas data-w="640" data-h="480"></canvas><div class="ap"><i></i></div></div>
    <div class="side">
      <p>\[ … fórmula de apoio … \]</p>
      <ol class="phases">
        <li data-t="0">Primeira etapa.</li>
        <li data-t="1.2">Segunda etapa (começa em 1,2 s).</li>
      </ol>
    </div>
  </div></div>
</section>
```

- `class="slide anim"` desliga o ajuste de fonte e usa o layout de laboratório.
- `.ag` é uma grade com a área visual à esquerda e o texto à direita; `.ag.wide` é uma coluna só; `.trio` são três figuras lado a lado; `.duo` dentro de `.sb` são dois canvas.
- `.sb` é a moldura branca; `.ap > i` é a barrinha de progresso do laço.
- `<canvas data-w data-h>` define o tamanho em pixels do palco (1280×720). Ao lado de um painel de texto, use até ~640×480.
- `ol.phases > li[data-t]` são as legendas sincronizadas: o motor destaca a última cujo `data-t` já passou. Não é preciso código para isso.
- Chips: `chip` (laranja) para "exemplo animado", `chip labc` para "interativo", `chip solc` para "solução". O menu marca automaticamente `data-anim`, `data-lab` e `data-sol`.

Slides interativos usam `data-lab="nome"` no lugar de `data-anim`, também com `class="slide anim"`. Painéis de controle vão em `<div class="side lab-ui">`.

## 2. API de `ANIMS`

```js
nome:{dur:7,                      // duração em segundos (a 1×); depois há uma pausa e o laço recomeça
  setup(r){                        // r = <section>; roda uma vez, na primeira visita
    const [P]=planes(r);            // um Plane por <canvas>
    P.fit([[0,0],[5,15],[7,19]],1.2);
    return {P};                     // estado guardado entre quadros
  },
  draw(s,t){                       // t vai de 0 a dur; chamado a cada quadro
    const g=E(sg(t,1.2,3));         // fase de 1,2 s a 3 s com easing
    s.P.clear(); s.P.grid(); s.P.axes();
    if(g>0) s.P.arrow(0,0,5*g,15*g,C1,3.5,'5c₁','mid');
  }},
```

- O motor cuida de velocidade, pausa e reinício: `t` já vem escalado. Não use `setTimeout`, `setInterval` nem `requestAnimationFrame` dentro de uma animação.
- Escreva `draw` como função pura de `t` (calcule tudo a partir do tempo). Assim pausar, reiniciar e mudar a velocidade funcionam sem casos especiais.
- Para animações em DOM com mudanças discretas (destacar a célula `k`), guarde `s.k` e só reescreva quando mudar. Se o estado tiver `k`, o motor o zera no reinício.
- Atualize textos KaTeX com `tex(el, '…')` apenas quando o conteúdo mudar; números que mudam a cada quadro vão em `innerHTML` simples com `fmt()`.

## 3. API de `LABS`

```js
nome:{setup(r){                  // monta controles, ouvintes e estado
    const [P]=planes(r), st={P, M:[1,0,0,1], tw:null};
    st.draw=()=>{ … desenha a partir de st … };
    $$('[data-m]',r).forEach(b=>b.onclick=()=>{st.tw={from:st.M.slice(),to:b.dataset.m.split(',').map(Number),t:0};});
    st.draw(); return st;
  },
  frame(st,dt){                    // a cada quadro; dt já multiplicado pela velocidade e 0 em pausa
    const w=st.tw; if(!w) return;
    w.t=Math.min(1,w.t+dt/0.9); st.M=LM(w.from,w.to,E(w.t)); st.draw(); if(w.t>=1) st.tw=null;
  },
  reset(st){ … opcional: o botão ↺ chama isto … },
  load(st,dados){ … opcional: usado por botões data-goto … }},
```

- Transições de laboratório são feitas em `frame` com `dt`, nunca com `setTimeout`, para respeitar o controle de velocidade e a pausa.
- Simulações contínuas (como o NPC) avançam apenas quando `dt>0`, mas devem redesenhar sempre.
- Para ligar outro slide a um laboratório: `<button class="lb primary" data-goto="nome-do-lab" data-load="[1,2,2,4]">`. O motor vai até o slide e chama `LABS[nome].load(estado, dados)`.

## 4. Utilitários disponíveis

- Tempo: `cl(x,a,b)`, `sg(t,a,b)` (0→1 entre a e b), `E(u)` (easing), `L(a,b,u)`, `LM(A,B,u)` (interpola arrays).
- Matrizes 2×2 em ordem `[a,b,c,d]`: `ap(M,x,y)` aplica, `I2` identidade.
- Texto: `fmt(v,casas)` (sinal de menos tipográfico), `sub(n)` (dígitos subscritos), `tex(el,s,display)`.
- DOM: `$`, `$$`, `setMat(el,valores,colunas)` (preenche um `.mat` e devolve as células), `flashCells(cells)`.
- Canvas: `planes(r)` e a classe `Plane` com `fit`, `grid(M,cor,lw,passo)`, `axes`, `seg`, `line(dx,dy)`, `arrow(x0,y0,x1,y1,cor,lw,rótulo,'tip'|'mid',alpha)`, `dot`, `poly`, `text`; `eqLine(P,a,b,c,cor)` desenha `ax+by=c`.
- Ponteiro: `ptr(P,evento)` converte o clique para coordenadas do plano já considerando a escala do palco.
- Cores: `INK`, `MUT`, `GRID`, `C1` (azul), `C2` (laranja), `RES` (verde), `WARN` (vermelho) e versões suaves `C1S`, `C2S`, `RESS`, `WARNS`. Em fórmulas: `\color{#1F6FB2}` e `\color{#EB811B}`.
- Classes visuais: `.mat`, `.mat.lg`, `.mat.md`, `.mat.inp` (com `<input class="num">`), `.hl-a`/`.hl-b`/`.hl-c` (destaques), `.lb`/`.lb.primary` (botões), `.ctl` (rótulo + range), `.kv` (lista termo/valor), `.status.ok`/`.status.bad`, `table.rt`, `.ro`/`.ro.lg` (leitura numérica).

## 5. Catálogo de ideias por assunto

Use como ponto de partida; o conteúdo exato vem dos exemplos do próprio `.tex`.

- **Definições com índices** (matriz, sequência, tabela): percorrer elementos destacando linha e coluna.
- **Operações elemento a elemento**: destacar a posição correspondente nas duas entradas e preencher o resultado.
- **Produtos e somatórios**: linha × coluna passo a passo, mostrando a conta na legenda.
- **Combinações lineares**: vetores escalados encadeados ponta a ponta.
- **Transformações**: grade e figura interpolando de `I` até `A`; imagens dos vetores da base.
- **Composição / não comutatividade**: dois painéis com as ordens trocadas.
- **Núcleo, imagem, posto**: nuvem de pontos colapsando sobre a imagem; núcleo indo para zero.
- **Sistemas e eliminação**: retas girando em torno da solução a cada operação elementar.
- **Determinante**: paralelogramo das colunas com área com sinal, coluna girando.
- **Aplicações**: simulação (NPC, campo de visão), ajuste de modelo (regressão), propagação (rede neural).
- **Exercícios, desafios ou perguntas ao público**: slide de solução logo depois do enunciado, com botão `data-goto` para o laboratório relacionado quando houver.

## 6. Armadilhas já encontradas

- **Conflito de classes**: `.lab` é o rótulo flutuante das animações em DOM. Não use nomes genéricos em classes novas do menu ou de slides (o menu usa `ilab`, `new`, `sol`).
- **Rolagem por foco**: clicar em botões dentro do palco escalado fazia o navegador rolar o `#viewport`, deslocando todos os slides. O motor já zera a rolagem em cada troca e no evento `scroll`; não remova `unscroll()`.
- **Teclas em campos**: com o foco num `<input>`, as teclas não navegam (o motor ignora). Esc devolve o foco à apresentação. Não registre atalhos próprios sem essa checagem.
- **Arrastar no canvas vs. deslizar slide**: o gesto de deslizar ignora `input, button, select, canvas, .lab-ui`. Canvas arrastáveis ficam dentro de `.drag` (`touch-action:none`).
- **Coordenadas do ponteiro**: o palco é escalado com `transform`; use sempre `ptr(P,e)`, nunca `offsetX` cru.
- **Rótulos com fórmula**: em `.ctl label`, envolva o texto em `<span>` antes do `<output>`; senão o `justify-content:space-between` espalha os pedaços da fórmula.
- **Rótulos no canvas** não passam pelo KaTeX: use Unicode (`c₁`, `T(e₂)`, `d̂`, `f̂`, `A⁻¹`) e a fonte `MF`.
- **Fonte de números**: em DOM, `font-family:KaTeX_Main` deixa os números iguais aos das fórmulas.
- **Tamanho**: 640×480 de canvas mais o painel lateral cabe no palco; ao passar disso, rode o verificador para conferir transbordo.
