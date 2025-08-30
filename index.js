// 1) Capturar o formulário
const form = document.getElementById("form-contato");

// 2) Escutar o evento de envio (submit)
form.addEventListener("submit", function(event) {
  event.preventDefault(); // impede que a página recarregue

  // 3) Pegar os valores digitados
const nome = document.getElementById("nome").value;
const telefone = document.getElementById("telefone").value;

  // 4) Criar uma nova linha da tabela
const novaLinha = document.createElement("tr");
novaLinha.innerHTML = `<td>${nome}</td><td>${telefone}</td>`;

  // 5) Adicionar a linha dentro do tbody
document.getElementById("lista-contatos").appendChild(novaLinha);

  // 6) Limpar os campos do formulário
form.reset();
});
