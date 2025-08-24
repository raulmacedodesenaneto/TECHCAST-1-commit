function abrirPlayer(url) {
      const modal = document.getElementById("playerModal");
      const iframe = document.getElementById("playerFrame");
      iframe.src = url;
      modal.style.display = "flex";
    }

    function fecharPlayer() {
      const modal = document.getElementById("playerModal");
      const iframe = document.getElementById("playerFrame");
      iframe.src = "";
      modal.style.display = "none";
    }

    // Fecha o modal ao clicar fora do conteúdo
    window.onclick = function (event) {
      const modal = document.getElementById("playerModal");
      if (event.target === modal) {
        fecharPlayer();
      }
    };
    function toggleMenu() {
  const menu = document.getElementById('menu');
  menu.classList.toggle('active');
}
