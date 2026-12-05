// a api urtilizada foi a de cotação (AwesomeAPI) | dolar e euro em relação ao real
// por ser a mais "condinzente" com a ideia do site e a q eu achei mais interresante
const URL_API = "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL";
const form = document.getElementById("form-doacao")
const resultadoDiv = document.getElementById("resultado")
const campoValor = document.getElementById("valor")
const selectMoeda = document.getElementById("moeda")
const statusCotacao = document.getElementById("status-cotacao")
const tabela = document.getElementById("tabela-cotacoes")
const corpoTabela = tabela.querySelector("tbody")
const botaoAtualizar = document.getElementById("btn-atualizar")
let cotacoes = null
function formatar(numero, casas) {
  return numero.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  })
}
async function buscarCotacoes() {
  statusCotacao.textContent = "Carregando cotações..."
  try {
    const resposta = await fetch(URL_API)
    if (!resposta.ok) {
      throw new Error("Erro " + resposta.status)
    }
    cotacoes = await resposta.json()
    mostrarCotacoes()
  } catch (erro) {
    cotacoes = null
    tabela.style.display = "none"
    statusCotacao.textContent =
      "Não foi possível carregar as cotações. Verifique sua conexão e clique em atualizar.";
  }
}
function mostrarCotacoes() {
  corpoTabela.innerHTML = ""
  [cotacoes.USDBRL, cotacoes.EURBRL].forEach(function (moeda) {
    const variacao = parseFloat(moeda.pctChange)
    const corClasse = variacao >= 0 ? "cor-verde" : "cor-vermelho"
    const linha = document.createElement("tr")
    linha.innerHTML = `
      <td>${moeda.code}</td>
      <td>R$ ${formatar(parseFloat(moeda.bid), 4)}</td>
      <td>R$ ${formatar(parseFloat(moeda.high), 4)}</td>
      <td>R$ ${formatar(parseFloat(moeda.low), 4)}</td>
      <td class="${corClasse}">${formatar(variacao, 2)}%</td>
    `
    corpoTabela.appendChild(linha)
  })
  const data = new Date(parseInt(cotacoes.USDBRL.timestamp) * 1000)
  statusCotacao.textContent = "Atualizado em " + data.toLocaleString("pt-BR") + " (fonte: AwesomeAPI)"
  tabela.style.display = "table"
}
function mostrarErro(mensagem) {
  resultadoDiv.className = ""
  resultadoDiv.classList.add("cor-vermelho")
  resultadoDiv.style.display = "block"
  resultadoDiv.textContent = mensagem
}
form.addEventListener("submit", async function (event) {
  event.preventDefault()
  const nome = document.getElementById("nome").value.trim()
  const valor = parseFloat(campoValor.value)
  const moeda = selectMoeda.value
  if (nome === "" || isNaN(valor) || valor <= 0) {
    mostrarErro("Por favor, informe seu nome e um valor de doação maior que zero!")
    return
  }
  if (cotacoes === null) {
    await buscarCotacoes()
  }
  if (cotacoes === null) {
    mostrarErro("Não foi possível obter a cotação agora. Tente novamente em instantes.")
    return
  }
  const taxa = parseFloat(cotacoes[moeda + "BRL"].bid)
  const convertido = valor / taxa;
  const refeicoes = Math.floor(valor / 10)
  const kits = Math.floor(valor / 25)
  const noites = Math.floor(valor / 40)
  let nivel = ""
  let corClasse = ""
  if (valor < 50) {
    nivel = "Doação Semente"
    corClasse = "cor-azul"
  } else if (valor < 200) {
    nivel = "Doação Apoio"
    corClasse = "cor-verde"
  } else if (valor < 500) {
    nivel = "Doação Transformadora"
    corClasse = "cor-laranja"
  } else {
    nivel = "Doação Recomeço"
    corClasse = "cor-roxo"
  }
  resultadoDiv.className = ""
  resultadoDiv.classList.add(corClasse)
  resultadoDiv.style.display = "block"
  resultadoDiv.innerHTML = `
    <p>Obrigado, <strong id="nome-doador"></strong>!</p>
    <p>Sua doação de R$ ${formatar(valor, 2)} equivale a
       <span class="valor-destaque">${convertido.toLocaleString("pt-BR", { style: "currency", currency: moeda })}</span></p>
    <p>Cotação usada: 1 ${moeda} = R$ ${formatar(taxa, 4)}</p>
    <p>Nível: ${nivel}</p>
    <p>Com esse valor, a ONG consegue oferecer:</p>
    <ul>
      <li>${refeicoes} refeições</li>
      <li>${kits} kits de higiene</li>
      <li>${noites} noites de acolhimento</li>
    </ul>`
  document.getElementById("nome-doador").textContent = nome;
})
campoValor.addEventListener("input", function () {
  const valor = parseFloat(campoValor.value)
  if (isNaN(valor) || valor <= 0) {
    campoValor.classList.add("campo-invalido")
  } else {
    campoValor.classList.remove("campo-invalido")
  }
})
document.querySelectorAll(".valor-rapido").forEach(function (botao) {
  botao.addEventListener("click", function () {
    campoValor.value = botao.dataset.valor
    campoValor.classList.remove("campo-invalido")
    campoValor.focus()
  })
})
selectMoeda.addEventListener("change", function () {
  if (resultadoDiv.style.display === "block" && form.checkValidity()) {
    form.requestSubmit()
  }
})
botaoAtualizar.addEventListener("click", buscarCotacoes)
buscarCotacoes()


//creio eu que o codigo esteja com alguns erros, pretendo re-analizar ele para ver oq a de ser corrigido e o que pode ser melhorado nele
//pretendo também usar tudo o que me foi ensinado para a criação de sites de forma intermediaria/profissonal para certos estabelecimentos da minha cidade
//deixo aqui no final desse codigo apenas algumas algumas considerações finais e agradecimentos a professora samira agradeço por todos os ensinamentos passados
//garanto que utilizarei de tudo que me foi ensinado em aulas para ser um bom desenvolvedor fullstack, pois me interessei bastante pela parte de front end