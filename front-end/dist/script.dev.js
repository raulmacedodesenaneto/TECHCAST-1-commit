"use strict";

function abrirPlayer(url) {
  var modal = document.getElementById("playerModal");
  var iframe = document.getElementById("playerFrame");
  iframe.src = url;
  modal.style.display = "flex";
}

function fecharPlayer() {
  var modal = document.getElementById("playerModal");
  var iframe = document.getElementById("playerFrame");
  iframe.src = "";
  modal.style.display = "none";
} // Fecha o modal ao clicar fora do conteúdo


window.onclick = function (event) {
  var modal = document.getElementById("playerModal");

  if (event.target === modal) {
    fecharPlayer();
  }
};

function toggleMenu() {
  var menu = document.getElementById('menu');
  menu.classList.toggle('active');
}
//# sourceMappingURL=script.dev.js.map
