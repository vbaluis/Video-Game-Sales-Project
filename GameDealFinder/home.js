async function loadFeaturedGames() {
    const featuredContainer = document.getElementById("featured-games-container");

    try {
        const response = await fetch("/api/deals");
        const games = await response.json();

        featuredContainer.innerHTML = "";

        games.slice(0, 5).forEach(function(game) {
            const gameSlide = document.createElement("div");
            gameSlide.className = "swiper-slide";

            gameSlide.innerHTML = `
                <img src="${game.thumb}" alt="${game.title}">
                <h3>${game.title}</h3>
                <p>Sale Price: $${game.salePrice}</p>
                <p>Normal Price: $${game.normalPrice}</p>
                <p>Store: ${game.storeName}</p>
            `;

            featuredContainer.appendChild(gameSlide);
        });

        new Swiper(".swiper", {
            slidesPerView: 1,
            spaceBetween: 15,
            loop: games.length > 1,

            // NEW: Left and right arrow navigation
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev"
            },

            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },

            breakpoints: {
                600: {
                    slidesPerView: 2
                },

                900: {
                    slidesPerView: 3
                }
            }
        });

    } catch (error) {
        featuredContainer.innerHTML = "<p>Could not load featured games.</p>";
        console.error(error);
    }
}

const chart = document.getElementById("gameChart");

if (chart) {
    new Chart(chart, {
        type: "bar",
        data: {
            labels: ["Elden Ring", "Cyberpunk 2077", "God of War"],
            datasets: [{
                label: "Regular Game Price ($)",
                data: [59.99, 49.99, 39.99]
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

loadFeaturedGames();