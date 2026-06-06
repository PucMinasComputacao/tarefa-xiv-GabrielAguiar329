const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function carregarDetalhes() {
    const container = document.getElementById("details-container");

    try {
        const response = await fetch(`http://localhost:3000/conteudos/${id}`);

        if (!response.ok) {
            throw new Error("Conteudo nao encontrado");
        }

        const item = await response.json();
        const tags = item.categorias.map(categoria => `<span>${categoria}</span>`).join("");

        document.title = `${item.titulo} | Detalhes`;

        container.innerHTML = `
            <section class="details-page">
                <a class="back-link" href="index.html">&#10094; Voltar ao catalogo</a>

                <article class="details-hero">
                    <div class="details-poster">
                        <img src="${item.imagem}" alt="${item.titulo}">
                    </div>

                    <div class="details-content">
                        <span class="section-kicker">${item.categoria}</span>
                        <h1>${item.titulo}</h1>

                        <div class="details-stats">
                            <strong>&#9733; ${item.estrelas}</strong>
                            <span>${item.destaque ? "Destaque" : "Catalogo"}</span>
                        </div>

                        <p>${item.descricaoCompleta}</p>

                        <div class="details-tags">
                            ${tags}
                        </div>

                        <a class="details-button" href="index.html">Ver mais titulos</a>
                    </div>
                </article>
            </section>
        `;
    } catch (erro) {
        console.error(erro);

        container.innerHTML = `
            <section class="details-page">
                <a class="back-link" href="index.html">&#10094; Voltar ao catalogo</a>

                <div class="details-empty">
                    <h1>Conteudo nao encontrado</h1>
                    <p>Confira se o item existe no catalogo e tente novamente.</p>
                </div>
            </section>
        `;
    }
}

carregarDetalhes();
