const criarData = texto => {
    const [ano, mes, dia] = texto.split('-').map(Number)
    return new Date(ano, mes - 1, dia)
}

const somarDias = (data, dias) => new Date(data.getFullYear(), data.getMonth(), data.getDate() + dias)

const chaveDoDia = data => `${data.getFullYear()}-${data.getMonth()}-${data.getDate()}`

const hojeSemHora = () => {
    const agora = new Date()
    return new Date(agora.getFullYear(), agora.getMonth(), agora.getDate())
}

const diasEntre = (inicio, fim) => Math.round((fim - inicio) / 86400000)

const ehFimDeSemana = data => data.getDay() === 0 || data.getDay() === 6
