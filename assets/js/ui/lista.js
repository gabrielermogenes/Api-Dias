const listaLegenda = document.getElementById('lista-legenda')
const listaFiltros = document.getElementById('lista-filtros')
const listaFiltroTodos = document.getElementById('lista-filtro-todos')
const listaGrupos = document.getElementById('lista-grupos')
const listaGrupoTemplate = document.getElementById('lista-grupo-template')
const listaItemTemplate = document.getElementById('lista-item-template')

const criarTag = (texto, tag) => {
    const elemento = criarElemento('span', 'lista__tag', texto)
    elemento.dataset.tag = tag
    return elemento
}

const criarItem = (feriado, hoje) => {
    const { data, nome, tipo, ponte } = feriado
    const item = listaItemTemplate.content.firstElementChild.cloneNode(true)
    const tags = item.querySelector('.lista__tags')
    const semana = item.querySelector('.lista__semana')
    const fimDeSemana = ehFimDeSemana(data)

    item.querySelector('.lista__data').dateTime = formatarDataISO(data)
    item.querySelector('.lista__dia').textContent = doisDigitos(data.getDate())
    item.querySelector('.lista__mes').textContent = MESES_CURTOS[data.getMonth()]
    item.querySelector('.lista__nome').textContent = nome
    item.querySelector('.lista__tipo').dataset.tipo = tipo
    item.querySelector('.lista__tipo-texto').textContent = TIPOS[tipo]
    semana.textContent = DIAS_SEMANA[data.getDay()]

    if (data < hoje) item.dataset.passado = ''
    if (fimDeSemana) semana.dataset.fds = ''
    if (chaveDoDia(data) === chaveDoDia(hoje)) tags.append(criarTag('Hoje', 'hoje'))
    if (fimDeSemana) tags.append(criarTag('Fim de semana', 'fds'))
    if (ponte) tags.append(criarTag(formatarPonte(ponte), 'ponte'))

    return item
}

const criarGrupo = (mes, feriados, hoje) => {
    const grupo = listaGrupoTemplate.content.firstElementChild.cloneNode(true)

    grupo.id = `mes-${mes}`
    grupo.querySelector('.lista__grupo-nome').textContent = MESES[mes]
    grupo.querySelector('.lista__grupo-contagem').textContent = contarDatas(feriados.length)
    grupo.querySelector('.lista__itens').append(...feriados.map(feriado => criarItem(feriado, hoje)))

    return grupo
}

const renderFiltros = (feriados, mesAtivo) => {
    listaFiltroTodos.setAttribute('aria-pressed', String(mesAtivo === null))

    listaFiltros.querySelectorAll('[data-mes]').forEach(botao => {
        const mes = Number(botao.dataset.mes)
        botao.disabled = !feriados.some(feriado => feriado.data.getMonth() === mes)
        botao.setAttribute('aria-pressed', String(mes === mesAtivo))
    })
}

const renderLista = ({ feriados, ano, pais, mesAtivo, hoje }) => {
    listaLegenda.textContent = mesAtivo === null
        ? `${pais}, ${ano}. Datas que já passaram ficam em cinza.`
        : `Mostrando ${MESES[mesAtivo].toLowerCase()}. Toque em "Ano todo" para ver tudo.`

    const grupos = MESES
        .map((_, mes) => ({ mes, feriados: feriados.filter(feriado => feriado.data.getMonth() === mes) }))
        .filter(grupo => grupo.feriados.length > 0 && (mesAtivo === null || grupo.mes === mesAtivo))
        .map(grupo => criarGrupo(grupo.mes, grupo.feriados, hoje))

    listaGrupos.replaceChildren(...grupos)
}
