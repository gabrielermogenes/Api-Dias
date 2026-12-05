const proximaRotulo = document.getElementById('proxima-rotulo')
const proximaContagem = document.getElementById('proxima-contagem')
const proximaUnidade = document.getElementById('proxima-unidade')
const proximaNome = document.getElementById('proxima-nome')
const proximaData = document.getElementById('proxima-data')
const proximaLink = document.getElementById('proxima-link')

const resumoTotal = document.getElementById('resumo-total')
const resumoTotalTexto = document.getElementById('resumo-total-texto')
const resumoAno = document.getElementById('resumo-ano')
const resumoPais = document.getElementById('resumo-pais')
const resumoDiaUtil = document.getElementById('resumo-dia-util')
const resumoDiaUtilTexto = document.getElementById('resumo-dia-util-texto')
const resumoFimDeSemana = document.getElementById('resumo-fim-de-semana')
const resumoFimDeSemanaTexto = document.getElementById('resumo-fim-de-semana-texto')
const resumoPontes = document.getElementById('resumo-pontes')
const resumoPontesTexto = document.getElementById('resumo-pontes-texto')

const renderDestaque = ({ feriado, modo }, ano, pais, hoje) => {
    if (!feriado) {
        proximaRotulo.textContent = `Sem datas em ${ano}, ${pais}`
        proximaContagem.textContent = '0'
        proximaUnidade.textContent = 'datas'
        proximaNome.textContent = ''
        proximaData.textContent = ''
        proximaLink.href = '#lista'
        return
    }

    const faltam = diasEntre(hoje, feriado.data)
    const mes = feriado.data.getMonth()

    if (modo === 'proximo' || modo === 'futuro') {
        proximaRotulo.textContent = modo === 'proximo'
            ? `Faltam para a próxima data, ${pais}`
            : `Faltam para a primeira data de ${ano}, ${pais}`
        proximaContagem.textContent = faltam === 0 ? 'Hoje' : faltam
        proximaUnidade.textContent = faltam === 0 ? '' : escolherPlural(faltam, 'dia', 'dias')
    } else {
        proximaRotulo.textContent = modo === 'passado'
            ? `Primeira data de ${ano}, ${pais}`
            : `Última data de ${ano}, ${pais}`
        proximaContagem.textContent = doisDigitos(feriado.data.getDate())
        proximaUnidade.textContent = MESES_CURTOS[mes].toLowerCase()
    }

    proximaNome.textContent = feriado.nome
    proximaData.textContent = formatarDataLonga(feriado.data)
    proximaLink.href = `#mes-${mes}`
}

const renderResumo = (resumo, ano, pais) => {
    resumoTotal.textContent = resumo.total
    resumoTotalTexto.textContent = escolherPlural(resumo.total, 'data', 'datas')
    resumoAno.textContent = ano
    resumoPais.textContent = pais
    resumoDiaUtil.textContent = resumo.diaUtil
    resumoDiaUtilTexto.textContent = escolherPlural(resumo.diaUtil, 'cai', 'caem')
    resumoFimDeSemana.textContent = resumo.fimDeSemana
    resumoFimDeSemanaTexto.textContent = escolherPlural(resumo.fimDeSemana, 'cai', 'caem')
    resumoPontes.textContent = resumo.pontes
    resumoPontesTexto.textContent = escolherPlural(resumo.pontes, 'ponte possível', 'pontes possíveis')
}
