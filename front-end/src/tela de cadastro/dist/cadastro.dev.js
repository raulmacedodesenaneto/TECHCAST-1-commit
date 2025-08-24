"use strict";

document.getElementById('formCadastro').addEventListener('submit', function _callee(e) {
  var nome, email, senha, confirmarSenha, termos, isValid, emailRegex, response, data;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          e.preventDefault(); // Limpa mensagens anteriores

          document.getElementById('successMessage').classList.add('hidden');
          document.getElementById('errorMessage').classList.add('hidden'); // Validação dos campos

          nome = document.getElementById('nome').value.trim();
          email = document.getElementById('email').value.trim();
          senha = document.getElementById('senha').value;
          confirmarSenha = document.getElementById('confirmarSenha').value;
          termos = document.getElementById('termos').checked;
          isValid = true; // Validação do nome

          if (nome === '') {
            document.getElementById('nome').classList.add('input-error');
            document.getElementById('nome-error').classList.remove('hidden');
            isValid = false;
          } else {
            document.getElementById('nome').classList.remove('input-error');
            document.getElementById('nome-error').classList.add('hidden');
          } // Validação do email


          emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

          if (!emailRegex.test(email)) {
            document.getElementById('email').classList.add('input-error');
            document.getElementById('email-error').classList.remove('hidden');
            isValid = false;
          } else {
            document.getElementById('email').classList.remove('input-error');
            document.getElementById('email-error').classList.add('hidden');
          } // Validação da senha


          if (senha.length < 6) {
            document.getElementById('senha').classList.add('input-error');
            document.getElementById('senha-error').classList.remove('hidden');
            isValid = false;
          } else {
            document.getElementById('senha').classList.remove('input-error');
            document.getElementById('senha-error').classList.add('hidden');
          } // Validação da confirmação de senha


          if (senha !== confirmarSenha) {
            document.getElementById('confirmarSenha').classList.add('input-error');
            document.getElementById('confirmarSenha-error').classList.remove('hidden');
            isValid = false;
          } else {
            document.getElementById('confirmarSenha').classList.remove('input-error');
            document.getElementById('confirmarSenha-error').classList.add('hidden');
          } // Validação dos termos


          if (!termos) {
            // Podemos adicionar feedback visual aqui se necessário
            isValid = false;
          }

          if (isValid) {
            _context.next = 17;
            break;
          }

          return _context.abrupt("return");

        case 17:
          // Mostra loading no botão
          document.getElementById('btnText').classList.add('hidden');
          document.getElementById('btnLoading').classList.remove('hidden');
          _context.prev = 19;
          _context.next = 22;
          return regeneratorRuntime.awrap(fetch('https://api.example.com/cadastro', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              nome: nome,
              email: email,
              senha: senha
            })
          }));

        case 22:
          response = _context.sent;

          if (response.ok) {
            _context.next = 25;
            break;
          }

          throw new Error('Erro ao cadastrar');

        case 25:
          _context.next = 27;
          return regeneratorRuntime.awrap(response.json());

        case 27:
          data = _context.sent;
          // Mostra mensagem de sucesso
          document.getElementById('successText').textContent = "Bem-vindo(a), ".concat(data.nome, "! Seu cadastro foi realizado com sucesso.");
          document.getElementById('successMessage').classList.remove('hidden'); // Reseta o formulário

          document.getElementById('formCadastro').reset();
          _context.next = 38;
          break;

        case 33:
          _context.prev = 33;
          _context.t0 = _context["catch"](19);
          console.error('Erro:', _context.t0);
          document.getElementById('errorText').textContent = 'Ocorreu um erro ao tentar cadastrar. Por favor, tente novamente mais tarde.';
          document.getElementById('errorMessage').classList.remove('hidden');

        case 38:
          _context.prev = 38;
          // Esconde loading no botão
          document.getElementById('btnText').classList.remove('hidden');
          document.getElementById('btnLoading').classList.add('hidden');
          return _context.finish(38);

        case 42:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[19, 33, 38, 42]]);
});
//# sourceMappingURL=cadastro.dev.js.map
