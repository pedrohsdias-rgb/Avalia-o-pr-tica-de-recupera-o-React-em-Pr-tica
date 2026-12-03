# React em Prática — Guia Interativo

Guia de estudos feito em React para revisar conceitos básicos de desenvolvimento web.
Projeto da avaliação prática de recuperação — SENAI Santa Catarina, Programação de Aplicativos.

**Site publicado:** https://SEU-PROJETO.vercel.app  <!-- troque pelo link da Vercel -->

## Funcionalidades

- 8 cards com explicação, exemplo prático e, em 7 deles, um erro comum com a correção.
- **Conteúdos revisados:** botão em cada card que marca/desmarca e atualiza o contador (ex.: 2/8).
- **Minhas dúvidas:** campo de texto que recusa entradas vazias ou só com espaços (`trim()`).

## Tecnologias

React, Vite, JavaScript (JSX), CSS, Git e GitHub, Vercel.

## Como executar

```bash
npm install
npm run dev
```

Para gerar a versão de produção: `npm run build` (saída na pasta `dist`).

## Organização

```
src/
  App.jsx
  App.css
  main.jsx
  componentes/
    Header.jsx
    CardConceito.jsx
    ListaDuvidas.jsx
```

## Fluxo Git

O desenvolvimento foi feito na branch `desenvolvimento` e integrado à `main` com `git merge`.

Autor: Pedro Dias
