let imagensOriginais = [];

fetch("api.json")
  .then(res => res.json())
  .then(data => {
    imagensOriginais = data.imagens;
    adicionarImagens(imagensOriginais);
  });

function adicionarImagens(lista) {
  const galeria = document.getElementById("galeria");

  lista.forEach(img => {
    const imagem = document.createElement("img");
    imagem.src = img.src;
    imagem.alt = img.alt;
    galeria.appendChild(imagem);
  });
}

// Detecta scroll
window.addEventListener("scroll", () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
    adicionarImagens(imagensOriginais); // duplica
  }
});
