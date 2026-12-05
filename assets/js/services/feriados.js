const definirTipo = tipos => {
    if (tipos.includes('Public')) return 'nacional'
    if (tipos.includes('Optional') || tipos.includes('Bank')) return 'facultativo'
    return 'comemorativa'
}

const calcularPonte = (data, tipo, diasComFeriado) => {
    const diaDaSemana = data.getDay()
    if (tipo === 'comemorativa' || (diaDaSemana !== 2 && diaDaSemana !== 4)) return null

    const ponte = somarDias(data, diaDaSemana === 2 ? -1 : 1)
    return diasComFeriado.has(chaveDoDia(ponte)) ? null : ponte
}

const converterFeriados = dados => {
    const nacionais = dados
        .filter(feriado => feriado.global)
        .map(feriado => ({
            data: criarData(feriado.date),
            nome: feriado.localName,
            tipo: definirTipo(feriado.types)
        }))
        .sort((a, b) => a.data - b.data)

    const diasComFeriado = new Set(nacionais.map(feriado => chaveDoDia(feriado.data)))

    return nacionais.map(feriado => ({
        ...feriado,
        ponte: calcularPonte(feriado.data, feriado.tipo, diasComFeriado)
    }))
}

const calcularResumo = feriados => {
    const fimDeSemana = feriados.filter(feriado => ehFimDeSemana(feriado.data)).length

    return {
        total: feriados.length,
        diaUtil: feriados.length - fimDeSemana,
        fimDeSemana,
        pontes: feriados.filter(feriado => feriado.ponte).length
    }
}

const encontrarDestaque = (feriados, ano, hoje) => {
    const anoAtual = hoje.getFullYear()

    if (ano < anoAtual) return { feriado: feriados[0], modo: 'passado' }
    if (ano > anoAtual) return { feriado: feriados[0], modo: 'futuro' }

    const proximo = feriados.find(feriado => feriado.data >= hoje)
    if (proximo) return { feriado: proximo, modo: 'proximo' }

    return { feriado: feriados[feriados.length - 1], modo: 'encerrado' }
}
