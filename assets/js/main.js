const header = document.getElementById('header')
const seletorPais = document.getElementById('country')
const seletorAno = document.getElementById('year')
const calendarioAno = document.getElementById('calendario-ano')

const atualizarHeader = () => header.classList.toggle('header--scrolled', window.scrollY > 8)
window.addEventListener('scroll', atualizarHeader, { passive: true })
atualizarHeader()

mountGooeyNav('#menu', {
    initialActiveIndex: 0,
    theme: 'light',
    color: '#14233F',
    colors: ['#F5B23D', '#14233F'],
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
        '--gn-frame-shadow': 'var(--glass-shadow)'
    }
})

const glideSelectProps = {
    accentColor: '#14233F',
    surfaceColor: 'var(--glass-bg)',
    highlightColor: 'rgba(20, 35, 63, 0.08)',
    textColor: '#14233F',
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
