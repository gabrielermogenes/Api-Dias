const escolherPlural = (quantidade, singular, plural) => quantidade === 1 ? singular : plural

const contarDatas = quantidade => {
    if (quantidade === 0) return 'sem datas'
    return `${quantidade} ${escolherPlural(quantidade, 'data', 'datas')}`
}

const doisDigitos = numero => String(numero).padStart(2, '0')

const formatarDataISO = data => `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(data.getDate())}`

const formatarDataLonga = data =>
    data.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

const formatarPonte = data =>
    `Ponte: ${DIAS_SEMANA_CURTOS[data.getDay()]}, ${data.getDate()} ${MESES_CURTOS[data.getMonth()].toLowerCase()}`
