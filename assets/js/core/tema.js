const temaAtual = () => document.documentElement.dataset.tema

const aplicarTema = tema => {
    document.documentElement.dataset.tema = tema
    localStorage.setItem('tema', tema)
}

const temaInicial = localStorage.getItem('tema')
    || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro')

document.documentElement.dataset.tema = temaInicial
