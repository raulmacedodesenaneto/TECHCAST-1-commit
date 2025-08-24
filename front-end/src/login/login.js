    document.getElementById('loginForm').addEventListener('submit', async function(e) {
      e.preventDefault(); // Impede o envio padrão do formulário

      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const loadingIndicator = document.getElementById('loadingIndicator');

      // Mostra o indicador de carregamento
      loadingIndicator.style.display = 'block';

      try {
        const response = await fetch('https://api.example.com/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
          throw new Error('Erro ao fazer login');
        }

        const data = await response.json();
        // Aqui você pode armazenar o token ou redirecionar o usuário
        console.log('Login bem-sucedido:', data);
        alert('Login realizado com sucesso!');

      } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao fazer login. Verifique suas credenciais e tente novamente.');
      } finally {
        // Esconde o indicador de carregamento
        loadingIndicator.style.display = 'none';
      }
    });
