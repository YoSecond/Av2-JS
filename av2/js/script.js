const menu = document.querySelector(".menu-inicio")
const barra = document.createElement("div")
barra.className = "barra-progresso"
menu.appendChild(barra)
const botaoTopo = document.createElement("button")
botaoTopo.className = "btn-topo"
botaoTopo.textContent = "↑"
botaoTopo.setAttribute("aria-label", "Voltar ao topo")
document.body.appendChild(botaoTopo)
botaoTopo.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" })
})
window.addEventListener("scroll", function () {
  const rolagem = window.scrollY
  const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
  if (rolagem > 100) {
    menu.classList.add("menu-scroll")
  } else {
    menu.classList.remove("menu-scroll")
  }
  botaoTopo.style.display = rolagem > 300 ? "block" : "none"
  const porcentagem = alturaTotal > 0 ? (rolagem / alturaTotal) * 100 : 0
  barra.style.width = porcentagem + "%"
})