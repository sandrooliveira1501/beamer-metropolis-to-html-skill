---
name: beamer-para-html-animado
description: Converte apresentações LaTeX/Beamer (.tex) de qualquer tipo (aulas, palestras, defesas, seminários, reuniões, pitches, eventos) em slides HTML autocontidos, preservando a ordem e o conteúdo de cada frame, com tema de cores e apresentador escolhidos pelo usuário, e acrescenta slides novos com exemplos animados e laboratórios interativos (controle de velocidade, menu lateral, navegação por teclado e funcionamento offline). Use sempre que o usuário enviar um arquivo .tex de slides ou Beamer e pedir HTML, slides web, "apresentação com animações", "versão interativa" ou algo parecido, mesmo sem a palavra Beamer; também quando pedir para acrescentar animações, exemplos interativos ou soluções a uma apresentação gerada por esta skill. Converts Beamer/LaTeX slide decks to animated HTML slides.
---

# Beamer → slides HTML animados

Esta skill transforma um `.tex` de Beamer num único arquivo `.html` que roda localmente (duplo clique), com fórmulas em KaTeX embutido, visual inspirado no tema Metropolis (com a paleta que o usuário escolher) e slides extras de exemplos animados e laboratórios interativos.

Serve para qualquer apresentação: aula, palestra, defesa de tese, seminário, reunião de equipe, pitch, evento. Ajuste o vocabulário ao tipo ("público", "apresentador", "conteúdo"), sem supor que é uma aula.

O princípio que guia tudo: **o conteúdo do autor é intocável; o que acrescentamos são páginas novas**. Cada frame original aparece na mesma ordem, com o mesmo texto e as mesmas fórmulas. Exemplos animados, laboratórios e soluções entram como slides próprios, marcados no título e no menu, logo depois do slide a que se referem.

## Arquivos da skill

- `assets/template.html`: casco completo (CSS, motor da apresentação, barra de controles, menu, utilitários de desenho). Tem marcadores que o script de montagem substitui. As cores ficam em variáveis CSS no `:root`.
- `assets/exemplo/`: uma apresentação de Álgebra Linear convertida de ponta a ponta: o `.tex` original (`aula-original.tex`) e o resultado (`slides.html`, `anims.js`, `labs.js`, `macros.json`). É a melhor referência de estilo e de código, mesmo para apresentações de outro assunto; reaproveite animações e laboratórios dali quando couber.
- `scripts/build_deck.py`: monta o HTML final e embute o KaTeX com as fontes.
- `scripts/check_deck.py`: abre o resultado no Chromium headless e aponta erros de JS, fórmulas quebradas, slides que transbordam e gera capturas.
- `references/mapeamento-latex.md`: como cada construção do Beamer vira HTML. Leia antes de converter.
- `references/animacoes-e-laboratorios.md`: API de `ANIMS` e `LABS`, utilitários, catálogo de ideias e armadilhas conhecidas. Leia antes de escrever animações.

## Fluxo de trabalho

### 0. Perguntar antes de começar

Antes de converter, leia rapidamente o preâmbulo do `.tex` (`\title`, `\subtitle`, `\author`, `\institute`, `\date`, `\usecolortheme`) e então faça as perguntas abaixo numa única rodada (com a ferramenta de perguntas de múltipla escolha, se houver; senão, em texto curto). Ofereça como opção o que já estiver no `.tex`.

1. **Tema de cores.** Opções: as paletas da tabela abaixo, ou "cores da minha marca/instituição" (o usuário informa 1 a 3 cores em hex).
2. **Apresentador.** Nome que aparece na página de título; se o `.tex` tiver `\author`, ofereça usá-lo. Pergunte também se quer afiliação/organização e data na capa (ambos opcionais; deixe em branco se não informar).
3. **Tipo de apresentação e público** (aula, palestra técnica, defesa, reunião executiva, evento…). Isso define o tom dos títulos dos slides novos e quantos extras fazem sentido.
4. **Extras desejados** (múltipla escolha): exemplos animados, laboratórios interativos, slides de solução para exercícios/perguntas, nenhum (só conversão).

Se o usuário não estiver presente para responder, use: tema Metropolis, autor/afiliação/data do próprio `.tex` (ou nada), tipo inferido pelo conteúdo e extras animados + interativos onde houver exemplos concretos; diga no início da resposta o que foi assumido.

#### Paletas prontas

| Tema | `--teal` (barra de título, escuro) | `--orange` (destaque) | `--c1` | `--c2` | `--chrome` / `--chrome2` (interface) |
|---|---|---|---|---|---|
| Metropolis (padrão) | `#23373B` | `#EB811B` | `#1F6FB2` | `#EB811B` | `#1B2A2D` / `#24373B` |
| Azul corporativo | `#1B2B4B` | `#2F80ED` | `#2F80ED` | `#F2994A` | `#141F36` / `#1E2D4D` |
| Verde natureza | `#1E3B2F` | `#3FA34D` | `#2B7A78` | `#E9A23B` | `#16291F` / `#21392C` |
| Vinho elegante | `#3B1C2A` | `#C0395B` | `#5B6CC2` | `#C0395B` | `#2A141E` / `#3A1E2B` |
| Roxo moderno | `#2D1B4E` | `#8E5CF7` | `#8E5CF7` | `#F2A541` | `#1F1336` / `#2C1C4A` |
| Grafite neutro | `#2B2B2B` | `#E0533D` | `#3A7BD5` | `#E0533D` | `#1E1E1E` / `#2A2A2A` |

Para cores da marca: use a cor mais escura como `--teal`, a mais viva como `--orange` e `--c2`, e uma complementar como `--c1`; derive `--chrome`/`--chrome2` escurecendo `--teal`. Confira contraste (texto branco sobre `--teal` e `--orange` legível; ≥ 4,5:1 para texto pequeno). Mantenha `--res` (verde, resultado) e `--warn` (vermelho, alerta) com significado semântico, a menos que colidam com a paleta.

**Como aplicar:** coloque no início do `slides.html` um bloco que sobrescreve as variáveis, por exemplo:

```html
<style>:root{--teal:#1B2B4B;--orange:#2F80ED;--c1:#2F80ED;--c2:#F2994A;--chrome:#141F36;--chrome2:#1E2D4D}</style>
```

Como vem depois do CSS do template, ele vence. Só edite `assets/template.html` se o usuário quiser mudar o padrão de todas as apresentações. Nas animações e laboratórios, use as variáveis (ou leia-as com `getComputedStyle`) em vez de cores fixas, para que acompanhem o tema.

### 1. Ler o `.tex` inteiro

Leia o arquivo todo (não só o começo). Anote:
- macros do preâmbulo (`\newcommand`, `\DeclareMathOperator`), título, subtítulo;
- a sequência de `\section` e `\frame`/`frame`, na ordem;
- os exemplos concretos de cada frame (números, dados, gráficos, processos, sistemas, figuras): as animações devem usar esses mesmos exemplos;
- elementos sem equivalente direto (TikZ, imagens, tabelas complexas).

Se o usuário já tiver uma versão anterior (por exemplo, um primeiro HTML com laboratórios), liste os exemplos que existem lá e não nos slides, para incluí-los.

### 2. Escrever `macros.json` e `slides.html`

Trabalhe numa pasta de trabalho própria (por exemplo `<nome>/`). Siga `references/mapeamento-latex.md`:
- página de título com o título do `.tex` e o **apresentador, afiliação e data informados na etapa 0** (eles substituem `\author`/`\institute`/`\date` do `.tex` quando diferentes); omita linhas vazias;
- bloco `<style>` do tema no topo;
- páginas de seção (`data-sec`) e um `<section class="slide">` por frame;
- fórmulas coladas como `$…$` e `\[ … \]`; o KaTeX as renderiza no carregamento com as macros do preâmbulo;
- não resuma, não reescreva e não reordene o texto dos frames. Ajustes de forma (quebrar um frame longo em "(cont.)") são aceitáveis e devem ser comunicados.

Para apresentações longas, escreva o `slides.html` em partes (por seção) e concatene; isso evita erros em arquivos enormes.

### 3. Planejar os slides novos

Respeite os extras escolhidos na etapa 0. Para cada frame com um exemplo concreto, decida se um slide novo ajuda. Bons candidatos, conforme o tipo de apresentação:
- conteúdo técnico ou didático: definições com índices, operações passo a passo, transformações geométricas, algoritmos, exercícios (slide de solução);
- palestras, defesas e pesquisa: pipeline ou metodologia animados, resultados que crescem ao longo do tempo, comparação antes/depois, simulação do modelo proposto;
- negócios e reuniões: evolução de indicadores, funil ou processo animado, simulador "e se" com controles (preço, volume, cenário).

Evite animar frames puramente conceituais ou textuais só por animar. Numa reunião executiva, menos extras costuma ser melhor.

Tipos de slide novo:
- **Exemplo animado** (`data-anim`, chip "exemplo animado"): linha do tempo em laço, com legendas sincronizadas em `ol.phases`.
- **Laboratório interativo** (`data-lab`, chip "interativo"): o público mexe em controles, digita valores, arrasta pontos. Use quando o valor está em experimentar.
- **Solução** (`data-sol`, chip "solução"): resposta a um exercício, desafio ou pergunta do slide anterior, em texto e fórmulas, com botão `data-goto` para o laboratório relacionado quando fizer sentido.

Coloque cada slide novo imediatamente depois do slide original correspondente. Dê títulos descritivos (não "Exemplo 3").

### 4. Escrever `anims.js` e `labs.js`

Siga `references/animacoes-e-laboratorios.md`. Regras que mantêm o controle de velocidade funcionando:
- animações são funções de `t` (o motor já aplica velocidade, pausa e laço);
- laboratórios fazem transições em `frame(st, dt)` usando `dt`;
- nada de `setTimeout`/`setInterval`/`requestAnimationFrame` próprios;
- cores vindas das variáveis do tema.

Comece copiando a animação mais parecida de `assets/exemplo/anims.js`.

### 5. Montar

```bash
python <pasta-da-skill>/scripts/build_deck.py \
  --slides slides.html --anims anims.js --labs labs.js --macros macros.json \
  --title "Título da apresentação" --out <pasta-de-saída>/<nome>-slides.html
```

O script embute o KaTeX (instala via npm se preciso) para o arquivo funcionar offline. Só a fonte Fira Sans vem da internet; sem conexão, o navegador usa uma fonte do sistema.

### 6. Verificar

```bash
python <pasta-da-skill>/scripts/check_deck.py <pasta-de-saída>/<nome>-slides.html --shots /tmp/shots
```

Corrija tudo o que ele apontar: erros de JavaScript, `.katex-error`, slides que transbordam, fonte abaixo de 18px (divida o frame), conteúdo animado fora da área. Depois **olhe** `contato.png` e algumas capturas individuais: problemas de layout (rótulos sobrepostos, figura pequena demais, legenda que não acompanha a animação) e de cor (tema aplicado em todo lugar, contraste legível, nenhuma cor fixa antiga sobrando) só aparecem olhando. Itere até ficar limpo.

### 7. Entregar

Entregue o arquivo ao usuário (com a ferramenta de envio de arquivos do ambiente). Na resposta, conte em prosa curta:
- quantos slides originais foram preservados e quantos novos entraram;
- uma lista dos slides novos (título e depois de qual slide original);
- tema de cores e dados da capa usados;
- os controles e atalhos;
- qualquer aproximação feita (figura TikZ redesenhada, frame dividido).

## Controles que o template já oferece

Não reimplemente; apenas confira que funcionam:
- barra inferior: abrir/fechar menu, slide anterior/próximo com contador, pausar e reiniciar a animação, **velocidade de 0,25× a 3×** (vale para animações, transições de laboratório e entrada do conteúdo), tela cheia;
- teclado: ←/→, PageUp/PageDown, espaço, Home/End, Ctrl+←/→, M ou Ctrl+B (menu), P (pausa), R (reinicia), −/+ (velocidade), F (tela cheia), Esc (sai de um campo de texto);
- menu lateral com todos os slides, seções em destaque e etiquetas "animação", "interativo" e "solução"; o estado aberto/fechado fica salvo;
- deslizar para os lados no celular; o palco 1280×720 se adapta à janela; `#n` na URL abre o slide n.

## Pedidos de ajuste comuns

- **"Troque as cores"**: edite só o bloco `<style>:root{…}</style>` do `slides.html` e remonte.
- **"Mude o nome/afiliação na capa"**: edite a página de título no `slides.html` e remonte.
- **"Adicione o exemplo X"**: crie um slide novo (animado ou laboratório) depois do slide relacionado; não altere o original.
- **"Mude um controle/atalho"**: edite `assets/template.html` só se o usuário quiser a mudança em todas as apresentações; para uma só, edite o arquivo gerado.
- **Edições pequenas num deck já entregue**: edite o `slides.html`/`anims.js`/`labs.js` de trabalho e remonte, em vez de remendar o HTML final, que contém o KaTeX embutido e é grande.
