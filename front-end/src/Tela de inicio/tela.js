// Define o ano atual no rodapé
        document.getElementById('currentYear').textContent = new Date().getFullYear();

        // Função para adicionar nova categoria
        function addCategory() {
            const categoryInput = document.getElementById('newCategory');
            const categoryName = categoryInput.value.trim();

            if (categoryName) {
                const categoryList = document.getElementById('categoryList');
                const newCategory = document.createElement('div');
                newCategory.className = 'category';
                newCategory.textContent = categoryName;
                categoryList.appendChild(newCategory);
                categoryInput.value = ''; // Limpa o campo de entrada
            } else {
                alert('Por favor, insira um nome de categoria.');
            }
        }
