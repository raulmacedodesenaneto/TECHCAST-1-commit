"use strict";

// Define o ano atual no rodapé
document.getElementById('currentYear').textContent = new Date().getFullYear(); // Função para adicionar nova categoria

function addCategory() {
  var categoryInput = document.getElementById('newCategory');
  var categoryName = categoryInput.value.trim();

  if (categoryName) {
    var categoryList = document.getElementById('categoryList');
    var newCategory = document.createElement('div');
    newCategory.className = 'category';
    newCategory.textContent = categoryName;
    categoryList.appendChild(newCategory);
    categoryInput.value = ''; // Limpa o campo de entrada
  } else {
    alert('Por favor, insira um nome de categoria.');
  }
}
//# sourceMappingURL=tela.dev.js.map
