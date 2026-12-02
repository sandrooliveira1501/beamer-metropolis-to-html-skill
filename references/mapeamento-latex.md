# Mapeamento Beamer → HTML

Este arquivo diz como cada construção do `.tex` vira markup do template. Leia-o antes de escrever o `slides.html`.

## Sumário
1. Preâmbulo e macros
2. Página de título e seções
3. Frames
4. Ambientes de texto
5. Matemática
6. Casos especiais e o que fazer quando algo não tem equivalente

## 1. Preâmbulo e macros

Converta cada `\newcommand` para o formato de macros do KaTeX em `macros.json`. Argumentos viram `#1`, `#2`.

| LaTeX | macros.json |
|---|---|
| `\newcommand{\R}{\mathbb{R}}` | `"\\R": "\\mathbb{R}"` |
| `\newcommand{\vet}[1]{\boldsymbol{#1}}` | `"\\vet": "\\bm{#1}"` |
| `\newcommand{\norma}[1]{\left\lVert #1\right\rVert}` | `"\\norma": "\\left\\lVert #1 \\right\\rVert"` |
| `\DeclareMathOperator{\posto}{posto}` | `"\\posto": "\\operatorname{posto}"` |

O KaTeX entende `\bm`, `\boldsymbol`, `\operatorname`, `\boxed`, `\text`, `bmatrix`, `pmatrix`, `cases`, `aligned`, `gathered`, `\color`, `\textcolor`. Ele não entende pacotes como `tikz`, `siunitx` ou `\usepackage`: veja a seção 6.

Pegue `\title`, `\subtitle`, `\author`, `\institute` e `\date` para a página de título. Ignore `\usetheme`, `\usecolortheme` e `\setbeamertemplate`: o template já imita o Metropolis.

## 2. Página de título e seções

```html
<section class="slide title-slide" data-title="Título">
  <div class="body"><div class="in center">
    <h1>…\title…</h1>
    <p class="sub">…\subtitle…</p>
    <div class="rule"></div>
    <p class="auth">…\author / \institute / \date…</p>
  </div></div>
</section>
```

Cada `\section{Nome}` vira uma página de seção vazia; o motor preenche o título e a barra de progresso:

```html
<section class="slide sec-slide" data-sec="Nome"></section>
```

Inclua as páginas de seção quando o tema as gera, o que o Metropolis faz por padrão. Se o `.tex` desliga isso (`sectionpage=none`), omita-as. `\subsection` não gera página: use apenas como contexto.

## 3. Frames

```html
<section class="slide" data-title="Texto do frametitle">
  <header class="ft">Texto do frametitle</header>
  <div class="body"><div class="in">
    … conteúdo …
  </div></div>
</section>
```

- `data-title` aparece no menu. Use texto simples; `$…$` ali aparece cru, então reescreva (ex.: `A⁻¹ desfaz A`).
- Frames sem `\frametitle` ganham `data-title` descritivo e não têm `<header>`.
- `[shrink]`, `[allowframebreaks]` e `[t]`/`[c]` são resolvidos pelo ajuste automático de fonte. Se o verificador apontar fonte abaixo de 18px, divida o frame em dois com o mesmo título seguido de "(cont.)", que é o que `allowframebreaks` faria.
- `[fragile]` com `verbatim`/`lstlisting`: use `<pre><code>` com o código escapado (`&lt;`, `&amp;`).
- `\pause`, `\only`, `\uncover`, `<n->`: o conteúdo inteiro aparece no slide (entrada escalonada já anima cada bloco). Não crie slides extras para as camadas.

## 4. Ambientes de texto

| LaTeX | HTML |
|---|---|
| parágrafo | `<p>…</p>` |
| `itemize` | `<ul><li>…</li></ul>` |
| `enumerate` | `<ol><li>…</li></ol>` |
| `\begin{block}{T}` | `<div class="block"><div class="bt">T</div><div class="bb">…</div></div>` |
| `\begin{alertblock}{T}` | `<div class="block alert">…` |
| `\begin{exampleblock}{T}` | `<div class="block">…` (mesmo visual de block) |
| `\begin{center}` | `<div class="center">…</div>` |
| `\textbf`, `\emph`, `\alert` | `<b>`, `<em>`, `<span class="t-c2">` |
| `{\Large …}` | `<span class="big">…</span>` ou um `style="font-size:…"` |
| `columns`/`column{0.5\textwidth}` | `<div style="display:grid;grid-template-columns:1fr 1fr;gap:32px">` com um `<div>` por coluna |
| `\includegraphics{f}` | `<img src="data:…">` embutido (base64) se o arquivo foi enviado; senão, uma caixa com o nome do arquivo e um aviso ao usuário |

Cada filho direto de `.in` entra com uma animação escalonada. Mantenha a estrutura plana (parágrafos, blocos de fórmula e listas como irmãos) para que a entrada fique natural.

## 5. Matemática

- Fórmulas inline ficam como `$…$` e fórmulas em destaque como `\[ … \]`, coladas diretamente no HTML como texto. O auto-render do KaTeX as processa no carregamento.
- `equation`, `equation*`, `align*`: converta para `\[ \begin{aligned} … \end{aligned} \]`. Remova `\label` e `&` de alinhamento só se não houver `aligned`.
- Cuidado com `&` seguido de letras que formam uma entidade HTML legada (`&para`, `&not`, `&copy`, `&reg`, `&lt`, `&gt`, `&amp`). Na prática é raro em matrizes; se aparecer, escreva `&amp;`.
- `<` e `>` dentro de fórmulas: escreva `\lt`/`\gt` ou `&lt;`/`&gt;`.
- Mantenha a pontuação dentro da fórmula como no original (`.` e `,` no fim de `\[ … \]`).

## 6. Casos especiais

- **TikZ/pgfplots**: não há conversão automática. Redesenhe a figura com um `<canvas>` e o `Plane` do template (ou SVG inline) mantendo o mesmo conteúdo, e avise o usuário que a figura foi refeita.
- **Tabelas `tabular`**: `<table class="rt">` com `<th>`/`<td>`; matemática dentro das células continua com `$…$`.
- **Referências, `\cite`, bibliografia**: mantenha o texto; um frame de referências vira lista.
- **Comandos desconhecidos**: se for macro do usuário, adicione ao `macros.json`; se for de pacote sem suporte, aproxime e liste no resumo final o que foi aproximado.
