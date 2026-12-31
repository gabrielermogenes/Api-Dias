<div align="center">

# 📅 dias.

**Todo feriado, um ano inteiro.**

Feriados nacionais de vários países, com o dia da semana e as pontes possíveis.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Licença MIT](https://img.shields.io/badge/Licença-MIT-2ea44f?style=for-the-badge)

</div>

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Como funciona por dentro](#como-funciona-por-dentro)
- [Como rodar no seu computador](#como-rodar-no-seu-computador)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Licença e autor](#licença-e-autor)

## Sobre o projeto

Escolha o país e o ano e veja quando cai cada feriado, quantos caem em dia útil e onde dá para emendar uma ponte.

## Funcionalidades

- 25 países no seletor, começando pelo Brasil
- Contagem de dias para o próximo feriado
- Resumo do ano: dias úteis, fim de semana e pontes possíveis
- Calendário do ano e lista das datas
- Tema claro e escuro

## Tecnologias

| Tecnologia | Para que serve aqui |
| --- | --- |
| **HTML5 e CSS3** | Layout e efeitos |
| **JavaScript** | Busca, cálculo das pontes e calendário |
| [**Nager.Date**](https://date.nager.at/) | API pública dos feriados |
| AOS e Remix Icon | Animações e ícones |

## Como funciona por dentro

```mermaid
flowchart LR
    A[País e ano] --> B[API Nager.Date]
    B --> C[Cálculo de dias úteis e pontes]
    C --> D[Destaque, calendário e lista]
    B -- erro --> E[Aviso na tela]
```

## Como rodar no seu computador

```bash
git clone https://github.com/gabrielermogenes/Api-Dias.git
cd Api-Dias
```

Abra o `index.html` com um servidor local (extensão **Live Server** do VS Code, `npx serve` ou `python -m http.server 5500`).

## Estrutura de pastas

```
index.html
assets/css/     base, componentes, efeitos e layout
assets/js/      core, data, services, ui e components
```

## Licença e autor

Distribuído sob a licença [MIT](LICENSE).

Feito por **Gabriel Ermogenes**: [GitHub](https://github.com/gabrielermogenes) · [LinkedIn](https://www.linkedin.com/in/devgabrielermogenes)
