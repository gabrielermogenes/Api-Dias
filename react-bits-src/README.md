# react-bits-src

Código-fonte dos componentes React Bits usados no site (GooeyNav e GlideSelect).
O site é HTML puro: aqui eles são compilados num único arquivo JS, com o React dentro.

## Onde fica cada coisa

| O quê | Onde |
| --- | --- |
| Componentes originais (JSX) | `src/GooeyNav.jsx`, `src/GlideSelect.jsx` |
| Funções que ligam os componentes ao HTML | `src/main.jsx` (`mountGooeyNav`, `mountGlideSelect`) |
| CSS dos componentes (fonte única) | `../assets/css/components/gooey-nav.css`, `glide-select.css` |
| Configuração (cores, tamanho etc.) | `../assets/js/main.js`, sem precisar compilar |
| JS compilado que o site carrega | `../assets/js/components/react-bits.js` |

## Quando precisa compilar

Só quando mudar algo em `src/` (o código dos componentes ou um componente novo).
Mudar o CSS ou as props em `assets/js/main.js` **não** precisa de build.

```bash
cd react-bits-src
npm install      # só na primeira vez
npm run build    # compila e já copia para assets/js/components/react-bits.js
```

## Adicionar outro componente React Bits

1. Coloque o `.jsx` em `src/` e o `.css` em `../assets/css/components/`, trocando o
   `import './Componente.css'` por `import '../../assets/css/components/componente.css'`.
2. Em `src/main.jsx`, crie uma função `mountX` e exponha em `window`.
3. Rode `npm run build`, adicione o `<link>` do CSS no `index.html` e chame `mountX` no `main.js`.
