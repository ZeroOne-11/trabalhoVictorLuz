const formulario = document.getElementById("formulario");
const resposta = document.getElementById("resposta");

function adicionarLinha(titulo, valor) {
  const paragrafo = document.createElement("p");
  const destaque = document.createElement("strong");

  destaque.textContent = `${titulo}: `;
  paragrafo.appendChild(destaque);
  paragrafo.append(valor);
  resposta.appendChild(paragrafo);
}

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const dados = new FormData(formulario);
  const nome = dados.get("nome");
  const email = dados.get("email");
  const telefone = dados.get("telefone");
  const data = dados.get("data");
  const modelo = dados.get("modelo");
  const mensagem = dados.get("mensagem") || "Sem mensagem adicional.";
  const preferencia = dados.get("preferencia");
  const novidades = dados.get("novidades") ? "Sim" : "Não";
  const dataFormatada = data ? new Date(`${data}T00:00:00`).toLocaleDateString("pt-BR") : "";

  resposta.replaceChildren();

  const titulo = document.createElement("h2");
  titulo.textContent = "Solicitação registrada";
  resposta.appendChild(titulo);

  adicionarLinha("Nome", nome);
  adicionarLinha("E-mail", email);
  adicionarLinha("Telefone", telefone);
  adicionarLinha("Data desejada", dataFormatada);
  adicionarLinha("Modelo", modelo);
  adicionarLinha("Preferência", preferencia);
  adicionarLinha("Convites Ouroboros Spaces", novidades);
  adicionarLinha("Mensagem", mensagem);
});

formulario.addEventListener("reset", function () {
  resposta.innerHTML = `
    <h2>Dados enviados</h2>
    <p>Preencha o formulário para visualizar sua solicitação nesta área.</p>
  `;
});
