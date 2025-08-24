document.getElementById('formCadastro').addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Limpa mensagens anteriores
            document.getElementById('successMessage').classList.add('hidden');
            document.getElementById('errorMessage').classList.add('hidden');
            
            // Validação dos campos
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const senha = document.getElementById('senha').value;
            const confirmarSenha = document.getElementById('confirmarSenha').value;
            const termos = document.getElementById('termos').checked;
            
            let isValid = true;
            
            // Validação do nome
            if (nome === '') {
                document.getElementById('nome').classList.add('input-error');
                document.getElementById('nome-error').classList.remove('hidden');
                isValid = false;
            } else {
                document.getElementById('nome').classList.remove('input-error');
                document.getElementById('nome-error').classList.add('hidden');
            }
            
            // Validação do email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                document.getElementById('email').classList.add('input-error');
                document.getElementById('email-error').classList.remove('hidden');
                isValid = false;
            } else {
                document.getElementById('email').classList.remove('input-error');
                document.getElementById('email-error').classList.add('hidden');
            }
            
            // Validação da senha
            if (senha.length < 6) {
                document.getElementById('senha').classList.add('input-error');
                document.getElementById('senha-error').classList.remove('hidden');
                isValid = false;
            } else {
                document.getElementById('senha').classList.remove('input-error');
                document.getElementById('senha-error').classList.add('hidden');
            }
            
            // Validação da confirmação de senha
            if (senha !== confirmarSenha) {
                document.getElementById('confirmarSenha').classList.add('input-error');
                document.getElementById('confirmarSenha-error').classList.remove('hidden');
                isValid = false;
            } else {
                document.getElementById('confirmarSenha').classList.remove('input-error');
                document.getElementById('confirmarSenha-error').classList.add('hidden');
            }
            
            // Validação dos termos
            if (!termos) {
                // Podemos adicionar feedback visual aqui se necessário
                isValid = false;
            }
            
            if (!isValid) {
                return;
            }
            
            // Mostra loading no botão
            document.getElementById('btnText').classList.add('hidden');
            document.getElementById('btnLoading').classList.remove('hidden');
            
            try {
                // Simulando chamada para a API do backend
                const response = await fetch('https://api.example.com/cadastro', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        nome,
                        email,
                        senha
                    })
                });
                
                if (!response.ok) {
                    throw new Error('Erro ao cadastrar');
                }
                
                const data = await response.json();
                
                // Mostra mensagem de sucesso
                document.getElementById('successText').textContent = `Bem-vindo(a), ${data.nome}! Seu cadastro foi realizado com sucesso.`;
                document.getElementById('successMessage').classList.remove('hidden');
                
                // Reseta o formulário
                document.getElementById('formCadastro').reset();
                
            } catch (error) {
                console.error('Erro:', error);
                document.getElementById('errorText').textContent = 'Ocorreu um erro ao tentar cadastrar. Por favor, tente novamente mais tarde.';
                document.getElementById('errorMessage').classList.remove('hidden');
            } finally {
                // Esconde loading no botão
                document.getElementById('btnText').classList.remove('hidden');
                document.getElementById('btnLoading').classList.add('hidden');
            }
        });