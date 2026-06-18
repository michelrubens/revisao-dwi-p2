const consultaCEP = document.getElementById("consulta-cep");
const card = document.getElementById("card");

consultaCEP.addEventListener("click", async () => {
  const cep = document.getElementById("cep").value;
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();
    card.innerHTML = `
      <p><strong>CEP:</strong> ${data.cep}</p>
      <p><strong>Logradouro:</strong> ${data.logradouro}</p>
      <p><strong>Bairro:</strong> ${data.bairro}</p>
      <p><strong>Cidade:</strong> ${data.localidade}</p>
      <p><strong>Estado:</strong> ${data.uf}</p>
    `;
  } catch (error) {
    console.error("Erro ao consultar CEP:", error);
  }
});
