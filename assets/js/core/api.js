const apiURL = 'https://date.nager.at/api/v3/PublicHolidays'

const buscarFeriados = (ano, pais) =>
    fetch(`${apiURL}/${ano}/${pais}`, { method: 'GET' })
        .then(res => {
            if (!res.ok) throw new Error(`A API respondeu ${res.status}`)
            return res.json()
        })
