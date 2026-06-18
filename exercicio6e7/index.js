const botao = document.getElementById("btn-alterar");
const botaoCor = document.getElementById("btn-alterar-cor");
const paragrafo = document.getElementById("texto-alvo");

botao.addEventListener("click", function () {
  paragrafo.textContent = "Texto alterado pelo JavaScript";
});

botaoCor.addEventListener("click", function () {
  document.body.style.backgroundColor = "yellow";
});
