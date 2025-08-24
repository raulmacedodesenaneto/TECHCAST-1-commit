"use strict";

document.getElementById('loginForm').addEventListener('submit', function _callee(e) {
  var email, password, loadingIndicator, response, data;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          e.preventDefault(); // Impede o envio padrão do formulário

          email = document.getElementById('email').value;
          password = document.getElementById('password').value;
          loadingIndicator = document.getElementById('loadingIndicator'); // Mostra o indicador de carregamento

          loadingIndicator.style.display = 'block';
          _context.prev = 5;
          _context.next = 8;
          return regeneratorRuntime.awrap(fetch('https://api.example.com/login', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              email: email,
              password: password
            })
          }));

        case 8:
          response = _context.sent;

          if (response.ok) {
            _context.next = 11;
            break;
          }

          throw new Error('Erro ao fazer login');

        case 11:
          _context.next = 13;
          return regeneratorRuntime.awrap(response.json());

        case 13:
          data = _context.sent;
          // Aqui você pode armazenar o token ou redirecionar o usuário
          console.log('Login bem-sucedido:', data);
          alert('Login realizado com sucesso!');
          _context.next = 22;
          break;

        case 18:
          _context.prev = 18;
          _context.t0 = _context["catch"](5);
          console.error('Erro:', _context.t0);
          alert('Erro ao fazer login. Verifique suas credenciais e tente novamente.');

        case 22:
          _context.prev = 22;
          // Esconde o indicador de carregamento
          loadingIndicator.style.display = 'none';
          return _context.finish(22);

        case 25:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[5, 18, 22, 25]]);
});
//# sourceMappingURL=login.dev.js.map
