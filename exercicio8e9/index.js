const btnAdicionar = document.getElementById("adicionar-curso");
const btnRemoverUltimo = document.getElementById("remover-ultimo");
const inputCurso = document.getElementById("novo-curso");
const listaCursos = document.getElementById("lista-cursos");

btnAdicionar.addEventListener("click", function () {
  const novoCurso = inputCurso.value;
  const novoItem = document.createElement("li");
  novoItem.textContent = novoCurso;
  listaCursos.appendChild(novoItem);
  inputCurso.value = "";
});

btnRemoverUltimo.addEventListener("click", function () {
  const ultimoItem = listaCursos.lastElementChild;
  if (ultimoItem) {
    listaCursos.removeChild(ultimoItem);
  }
});
