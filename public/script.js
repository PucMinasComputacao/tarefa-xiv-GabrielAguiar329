const API_URL = "http://localhost:3000/conteudos";

async function fetchItems() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Erro ao buscar conteúdos");
        }

        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

function createCard(item) {
    const card = document.createElement("div");
    const tags = item.tags
        .slice(0, 2)
        .map(tag => `<span>${tag}</span>`)
        .join("");

    card.classList.add("card");

    card.innerHTML = `
        <div class="card-image">
            <img src="${item.imagem}" alt="${item.titulo}">
        </div>

        <div class="card-content">
            <div class="card-meta">
                <span>${item.categoria}</span>
                <strong>&#9733; ${item.estrelas}</strong>
            </div>

            <h2>${item.titulo}</h2>

            <p>${item.descricaoCurta}</p>

            <div class="card-tags">
                ${tags}
            </div>

            <a href="details.html?id=${item.id}">
                Ver detalhes
            </a>
        </div>
    `;

    return card;
}

function renderCards(items) {
    const container = document.getElementById("cards-container");

    if (!container) return;

    container.innerHTML = "";

    items.forEach(item => {
        container.appendChild(createCard(item));
    });
}

function createCarouselSlide(item) {
    const slide = document.createElement("article");
    slide.classList.add("carousel-slide");

    slide.innerHTML = `
        <div class="carousel-content">
            <span>${item.categoria}</span>
            <h3>${item.titulo}</h3>
            <p>${item.descricaoCurta}</p>
            <strong>&#9733; ${item.estrelas}</strong>
            <a href="details.html?id=${item.id}">
                Ver detalhes
            </a>
        </div>

        <div class="carousel-poster">
            <img src="${item.imagem}" alt="${item.titulo}">
        </div>
    `;

    return slide;
}

function renderCarousel(items) {
    const featuredItems = items.filter(
        item => item.destaque === true
    );

    const carousel = document.getElementById("featured-carousel");
    const track = document.getElementById("carousel-track");
    const indicators = document.getElementById("carousel-indicators");

    if (!carousel || !track || !indicators) return;

    const prevButton = carousel.querySelector(".prev");
    const nextButton = carousel.querySelector(".next");

    let currentIndex = 0;
    let autoplay;

    track.innerHTML = "";
    indicators.innerHTML = "";

    if (featuredItems.length === 0) {
        carousel.style.display = "none";
        return;
    }

    featuredItems.forEach((item, index) => {
        track.appendChild(createCarouselSlide(item));

        const indicator = document.createElement("button");

        indicator.type = "button";

        indicator.addEventListener("click", () => {
            showSlide(index);
            restartAutoplay();
        });

        indicators.appendChild(indicator);
    });

    function showSlide(index) {
        currentIndex =
            (index + featuredItems.length) %
            featuredItems.length;

        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;

        [...indicators.children].forEach(
            (indicator, indicatorIndex) => {
                indicator.classList.toggle(
                    "active",
                    indicatorIndex === currentIndex
                );
            }
        );
    }

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    function restartAutoplay() {
        clearInterval(autoplay);
        autoplay = setInterval(nextSlide, 5000);
    }

    if (prevButton) {
        prevButton.addEventListener("click", () => {
            showSlide(currentIndex - 1);
            restartAutoplay();
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            nextSlide();
            restartAutoplay();
        });
    }

    carousel.addEventListener("mouseenter", () => {
        clearInterval(autoplay);
    });

    carousel.addEventListener("mouseleave", () => {
        restartAutoplay();
    });

    showSlide(0);
    restartAutoplay();
}

function renderChart(items) {
    const canvas = document.getElementById("meuGrafico");

    if (!canvas) return;

    const generos = {};

    items.forEach(item => {
        if (!item.categorias) return;

        item.categorias.forEach(genero => {
            generos[genero] = (generos[genero] || 0) + 1;
        });
    });

    new Chart(canvas, {
        type: "pie",
        data: {
            labels: Object.keys(generos),
            datasets: [{
                label: "Quantidade",
                data: Object.values(generos)
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: "Distribuição de conteúdos por gênero"
                },
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}
async function init() {
    const items = await fetchItems();

    renderCarousel(items);
    renderCards(items);
    renderChart(items);
}

document.addEventListener(
    "DOMContentLoaded",
    init
);