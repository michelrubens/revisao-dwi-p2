const userList = document.getElementById("user-list");

// Consumindo a API usando fetch
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((users) => {
    // Percorre o array de usuários retornados
    users.forEach((user) => {
      // Cria um elemento de lista para cada usuário
      const listItem = document.createElement("li");
      // Define o texto com o nome e e-mail
      listItem.textContent = `${user.name} - ${user.email}`;
      // Adiciona o item na lista (ul) do HTML
      userList.appendChild(listItem);
    });
  })
  .catch((error) => console.error("Erro ao buscar usuários:", error));
