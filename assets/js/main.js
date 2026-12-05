const header = document.getElementById('header')
const seletorPais = document.getElementById('country')
const seletorAno = document.getElementById('year')
const calendarioAno = document.getElementById('calendario-ano')

const atualizarHeader = () => header.classList.toggle('header--scrolled', window.scrollY > 8)
window.addEventListener('scroll', atualizarHeader, { passive: true })
atualizarHeader()

const coresDoMenu = {
    claro: { theme: 'light', color: '#14233F', colors: ['#F5B23D', '#14233F'] },
    escuro: { theme: 'dark', color: '#F5B23D', colors: ['#F5B23D', '#E8EDF5'] }
}

const menu = mountGooeyNav('#menu', {
    ...coresDoMenu[temaAtual()],
    activeIndex: 0,
    onChange: indice => {
        marcarItemDoMenu(indice)
        travarMenuDuranteRolagem()
    },
    size: 'md',
    frame: true,
    particleCount: 15,
    spread: 56,
    animationTime: 600,
    timeVariance: 300,
    gooeyness: 0.5,
    wobble: 0.5,
    hoverEffect: true,
    style: {
        '--gn-frame': 'var(--glass-bg)',
        '--gn-frame-edge': 'var(--glass-edge)',
        '--gn-frame-highlight': 'var(--glass-border)',
        '--gn-frame-shadow': 'var(--glass-shadow)',
        '--gn-ink': 'var(--ink)',
        '--gn-muted': 'var(--muted)'
    }
})

const secoesDoMenu = ['inicio', 'calendario', 'lista'].map(id => document.getElementById(id))
let itemDoMenu = 0
let menuTravado = null

const marcarItemDoMenu = indice => {
    if (indice === itemDoMenu) return
    itemDoMenu = indice
    menu.update({ activeIndex: indice })
}

const itemPelaRolagem = () => {
    const fimDaPagina = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    if (fimDaPagina) return secoesDoMenu.length - 1

    const limite = header.offsetHeight + 80
    return secoesDoMenu.reduce((atual, secao, indice) => secao.getBoundingClientRect().top <= limite ? indice : atual, 0)
}

const travarMenuDuranteRolagem = () => {
    clearTimeout(menuTravado)
    menuTravado = setTimeout(() => {
        menuTravado = null
        marcarItemDoMenu(itemPelaRolagem())
    }, 150)
}

const acompanharRolagem = () => {
    if (menuTravado) {
        travarMenuDuranteRolagem()
        return
    }
    marcarItemDoMenu(itemPelaRolagem())
}

window.addEventListener('scroll', acompanharRolagem, { passive: true })
marcarItemDoMenu(itemPelaRolagem())

const glideSelectProps = {
    accentColor: 'var(--ink)',
    surfaceColor: 'var(--glass-bg)',
    highlightColor: 'color-mix(in srgb, var(--ink) 8%, transparent)',
    textColor: 'var(--ink)',
    size: 'lg',
    radius: 18,
    menuWidth: 200,
    placement: 'bottom',
    align: 'left',
    popDuration: 180,
    glideDuration: 220,
    rememberPosition: true,
    showTags: true,
    disabled: false
}

mountGlideSelect('#country', { ...glideSelectProps, maxHeight: 320 })
mountGlideSelect('#year', glideSelectProps)

const coresDoFundo = {
    claro: { lightMode: true, colors: ['#F5B23D', '#2D4470', '#A8650A'], opacity: 0.45 },
    escuro: { lightMode: false, colors: ['#F5B23D', '#A9BAD6', '#5A7BC0'], opacity: 0.55 }
}

const fundo = mountAntigravity('#fundo', {
    ...coresDoFundo[temaAtual()],
    count: 1200,
    magnetRadius: 9,
    ringRadius: 7,
    particleSize: 0.9,
    autoAnimate: true,
    colorMode: 'conic',
    colorSpeed: 0.05,
    particleShape: 'capsule',
    particleVariance: 1,
    fieldStrength: 10,
    waveAmplitude: 1,
    waveCount: 3,
    waveSpeed: 0.4,
    rotationSpeed: 0,
    pulseSpeed: 3,
    depthFactor: 1,
    ambient: 0.25,
    lerpSpeed: 0.05,
    interactive: true,
    clickBurst: true,
    intro: true
})

const textosDoBotaoTema = () => temaAtual() === 'escuro'
    ? { icon: 'sun', ariaLabel: 'Mudar para o tema claro' }
    : { icon: 'moon', ariaLabel: 'Mudar para o tema escuro' }

const alternarTema = () => {
    aplicarTema(temaAtual() === 'escuro' ? 'claro' : 'escuro')
    menu.update(coresDoMenu[temaAtual()])
    fundo.update(coresDoFundo[temaAtual()])
    botaoTema.update(textosDoBotaoTema())
}

const botaoTema = mountSlingButton('#tema', {
    ...textosDoBotaoTema(),
    onSend: alternarTema,
    hint: 'Aperte Enter para trocar o tema, ou puxe o botão e solte.',
    padColor: 'var(--ink)',
    iconColor: 'var(--card)',
    accentColor: 'var(--sun)',
    wellColor: 'var(--card)',
    bandColor: 'var(--muted)',
    size: 52,
    strokeWidth: 3,
    armAt: 48,
    maxPull: 160,
    launchSpeed: 2600,
    recoil: 0.2,
    flight: 120,
    particles: 14,
    spread: 60,
    axis: 'any',
    tapSends: true
})

const estado = {
    pais: seletorPais.value,
    ano: Number(seletorAno.value),
    mesAtivo: null,
    feriados: [],
    pedido: 0,
    mesesAnimados: false
}

const semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const atualizarAnimacoes = () => {
    if (semAnimacao) {
        document.querySelectorAll('[data-aos]').forEach(elemento => elemento.removeAttribute('data-aos'))
        return
    }
    AOS.refreshHard()
}

const nomeDoPais = () => seletorPais.selectedOptions[0].textContent.trim()

const animarMeses = () => {
    calendarioAno.querySelectorAll('.calendario__mes').forEach((mes, indice) => {
        mes.dataset.aos = 'fade-up'
        mes.dataset.aosDelay = (indice % 4) * 80
    })
    estado.mesesAnimados = true
}

const desenharCalendario = () => {
    renderCalendario(calendarioAno, {
        ano: estado.ano,
        feriados: estado.feriados,
        mesAtivo: estado.mesAtivo,
        aoSelecionarMes: mes => selecionarMes(mes)
    })
}

const desenharLista = () => {
    renderFiltros(estado.feriados, estado.mesAtivo)
    renderLista({
        feriados: estado.feriados,
        ano: estado.ano,
        pais: nomeDoPais(),
        mesAtivo: estado.mesAtivo,
        hoje: hojeSemHora()
    })
}

const selecionarMes = mes => {
    estado.mesAtivo = estado.mesAtivo === mes ? null : mes
    desenharCalendario()
    desenharLista()
    atualizarAnimacoes()
}

const desenharTudo = () => {
    const hoje = hojeSemHora()
    const pais = nomeDoPais()

    renderDestaque(encontrarDestaque(estado.feriados, estado.ano, hoje), estado.ano, pais, hoje)
    renderResumo(calcularResumo(estado.feriados), estado.ano, pais)
    desenharCalendario()
    desenharLista()

    if (!estado.mesesAnimados) animarMeses()
    atualizarAnimacoes()
}

const mostrarErro = () => {
    proximaRotulo.textContent = 'Não foi possível carregar as datas'
    listaLegenda.textContent = 'Não foi possível carregar os feriados. Tente de novo em instantes.'
}

const carregarFeriados = () => {
    const pedido = estado.pedido + 1
    estado.pedido = pedido
    listaLegenda.textContent = 'Carregando datas...'

    buscarFeriados(estado.ano, estado.pais.toUpperCase())
        .then(dados => {
            if (pedido !== estado.pedido) return
            estado.feriados = converterFeriados(dados)
            estado.mesAtivo = null
            desenharTudo()
        })
        .catch(error => {
            if (pedido !== estado.pedido) return
            console.error(error)
            estado.feriados = []
            estado.mesAtivo = null
            desenharTudo()
            mostrarErro()
        })
}

seletorPais.addEventListener('change', () => {
    estado.pais = seletorPais.value
    carregarFeriados()
})

seletorAno.addEventListener('change', () => {
    estado.ano = Number(seletorAno.value)
    carregarFeriados()
})

listaFiltros.addEventListener('click', evento => {
    const botao = evento.target.closest('button')
    if (!botao) return
    selecionarMes(botao.dataset.mes === undefined ? null : Number(botao.dataset.mes))
})

proximaLink.addEventListener('click', () => {
    if (estado.mesAtivo !== null) selecionarMes(null)
})

AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
    disable: semAnimacao
})

carregarFeriados()
