async function loadDeals() {
    const dealsContainer = document.getElementById("deals-container");

    try {
        const response = await fetch("/api/deals");
        const deals = await response.json();

        dealsContainer.innerHTML = "";

        deals.forEach(function(game) {
            const gameBox = document.createElement("div");
            gameBox.className = "feature-box";

            gameBox.innerHTML = `
                <h3>${game.title}</h3>
                <img src="${game.thumb}" alt="${game.title}" width="150">
                <p>Sale Price: $${game.salePrice}</p>
                <p>Normal Price: $${game.normalPrice}</p>
                <p>Store: ${game.storeName}</p>
                <button class="button">Save Favorite</button>
            `;

            const saveButton = gameBox.querySelector("button");

            saveButton.addEventListener("click", function() {
                saveFavorite(game);
            });

            dealsContainer.appendChild(gameBox);
        });

    } catch (error) {
        dealsContainer.innerHTML = "<p>Could not load game deals.</p>";
    }
}

async function saveFavorite(game) {
    try {
        const response = await fetch("/api/savedfavs", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                game_id: game.gameID,
                game_title: game.title,
                game_image: game.thumb,
                store_name: game.storeName,
                deal_url: "https://www.cheapshark.com/redirect?dealID=" + game.dealID
            })
        });

        if (response.ok) {
            alert("Game saved to favorites!");
            loadFavorites();
        } else {
            alert("Could not save game.");
        }

    } catch (error) {
        alert("Something went wrong while saving the game.");
    }
}

async function loadFavorites() {
    const favoritesContainer = document.getElementById("favorites-container");

    try {
        const response = await fetch("/api/favs");
        const favorites = await response.json();

        favoritesContainer.innerHTML = "";

        if (favorites.length === 0) {
            favoritesContainer.innerHTML = "<p>No favorite games saved yet.</p>";
            return;
        }

        favorites.forEach(function(game) {
            const gameBox = document.createElement("div");
            gameBox.className = "feature-box";

            gameBox.innerHTML = `
                <h3>${game.game_title}</h3>
                <img src="${game.game_image}" alt="${game.game_title}" width="150">
                <p>Store: ${game.store_name}</p>
                <a href="${game.deal_url}" target="_blank">View Deal</a>
            `;

            favoritesContainer.appendChild(gameBox);
        });

    } catch (error) {
        favoritesContainer.innerHTML = "<p>Could not load favorite games.</p>";
    }
}

loadDeals();
loadFavorites();