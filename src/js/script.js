const featuredDishContainer = document.getElementById('featured-dish__container');

async function loadingFeaturedDish() {
  try {
    const resposta = await fetch('src/js/products/featured-dish.json'); 

    const dado = await resposta.json();

    renderChoice(dado.escolhaDoChef);
  } catch (error) {
    console.error("Erro ao carregar o cardápio:", error);
  }
}

function renderChoice(chef) {
  const precoFormatado = chef.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  featuredDishContainer.innerHTML = `
    <div class="featured-dish__image">
      <img src="${chef.imagem}" alt="${chef.titulo}">
    </div>
    <div class="featured-dish__content">
      <span class="featured-dish__badge">${chef.tag}</span>
      <h2 class="featured-dish__title">${chef.titulo}</h2>
      <div class="featured-dish__rating">★★★★★ ${chef.nota} (${chef.avaliacoes})</div>
      <p class="featured-dish__description">${chef.descricao}</p>
      <div class="featured-dish__footer">
        <span class="featured-dish__price">${precoFormatado}</span>
        <button class="featured-dish__button">Adicionar ao pedido +</button>
      </div>
    </div>
  `;
}

loadingFeaturedDish()