const LETRAS_SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

const FORCA_TIPO = { comemorativa: 1, facultativo: 2, nacional: 3 }

const LEGENDA_CALENDARIO = [
    { rotulo: 'Feriado', atributo: 'tipo', valor: 'nacional' },
    { rotulo: 'Ponto facultativo', atributo: 'tipo', valor: 'facultativo' },
    { rotulo: 'Ponte sugerida', atributo: 'ponte', valor: '' },
    { rotulo: 'Fim de semana', atributo: 'fds', valor: '' }
]

const desenharLegenda = () => {
    const lista = criarElemento('ul', 'calendario__legenda')
    lista.setAttribute('aria-label', 'Legenda do calendário')

    LEGENDA_CALENDARIO.forEach(item => {
        const amostra = criarElemento('span', 'calendario__amostra')
        amostra.dataset[item.atributo] = item.valor
        amostra.setAttribute('aria-hidden', 'true')

        const linha = criarElemento('li', 'calendario__legenda-item')
        linha.append(amostra, criarElemento('span', null, item.rotulo))
        lista.append(linha)
    })

    return lista
}

const desenharMes = (ano, mes, indice) => {
    const { tipoPorDia, pontes, contagem, hoje, mesAtivo, aoSelecionarMes } = indice
    const total = contagem[mes]
    const ativo = mesAtivo === mes

    const botao = criarElemento('button', 'calendario__mes')
    botao.type = 'button'
    botao.dataset.mes = mes
    botao.disabled = total === 0
    botao.setAttribute('aria-pressed', String(ativo))
    botao.setAttribute('aria-label', `${MESES[mes]}: ${contarDatas(total)}`)
    botao.addEventListener('click', () => {
        if (aoSelecionarMes) aoSelecionarMes(ativo ? null : mes)
    })

    const topo = criarElemento('span', 'calendario__mes-topo')
    topo.append(
        criarElemento('span', 'calendario__mes-nome', MESES[mes]),
        criarElemento('span', 'calendario__mes-contagem', contarDatas(total))
    )

    const dias = criarElemento('span', 'calendario__dias')
    dias.setAttribute('aria-hidden', 'true')
    LETRAS_SEMANA.forEach(letra => dias.append(criarElemento('span', 'calendario__semana', letra)))

    const vazias = new Date(ano, mes, 1).getDay()
    const diasNoMes = new Date(ano, mes + 1, 0).getDate()

    for (let i = 0; i < vazias; i++) dias.append(criarElemento('span'))

    for (let dia = 1; dia <= diasNoMes; dia++) {
        const data = new Date(ano, mes, dia)
        const chave = chaveDoDia(data)
        const celula = criarElemento('span', 'calendario__dia', String(dia))

        if (tipoPorDia.has(chave)) celula.dataset.tipo = tipoPorDia.get(chave)
        if (pontes.has(chave)) celula.dataset.ponte = ''
        if (ehFimDeSemana(data)) celula.dataset.fds = ''
        if (chave === hoje) celula.dataset.hoje = ''

        dias.append(celula)
    }

    botao.append(topo, dias)
    return botao
}

const renderCalendario = (container, { ano, feriados = [], mesAtivo = null, aoSelecionarMes = null }) => {
    const tipoPorDia = new Map()
    const pontes = new Set()
    const contagem = new Array(12).fill(0)

    feriados.forEach(feriado => {
        if (feriado.data.getFullYear() === ano) {
            const chave = chaveDoDia(feriado.data)
            const atual = tipoPorDia.get(chave)

            contagem[feriado.data.getMonth()] += 1
            if (!atual || FORCA_TIPO[feriado.tipo] > FORCA_TIPO[atual]) tipoPorDia.set(chave, feriado.tipo)
        }

        if (feriado.ponte) pontes.add(chaveDoDia(feriado.ponte))
    })

    const indice = { tipoPorDia, pontes, contagem, mesAtivo, aoSelecionarMes, hoje: chaveDoDia(new Date()) }

    const grade = criarElemento('div', 'calendario__grade')
    for (let mes = 0; mes < 12; mes++) grade.append(desenharMes(ano, mes, indice))

    const raiz = criarElemento('div', 'calendario')
    raiz.append(desenharLegenda(), grade)

    const focado = container.contains(document.activeElement) ? document.activeElement.dataset.mes : undefined

    container.replaceChildren(raiz)

    if (focado !== undefined) {
        const mesmoMes = grade.querySelector(`[data-mes="${focado}"]`)
        if (mesmoMes && !mesmoMes.disabled) mesmoMes.focus()
    }
}
