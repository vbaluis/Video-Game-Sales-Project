export default async function handler(req, res) {
    try {
        const headers = {
            "User-Agent": "GameDealFinder/1.0 (Student Project)"
        };

        const dealsResponse = await fetch(
            "https://www.cheapshark.com/api/1.0/deals?pageSize=10",
            { headers }
        );

        if (!dealsResponse.ok) {
            throw new Error("Could not retrieve game deals");
        }

        const deals = await dealsResponse.json();

        const storesResponse = await fetch(
            "https://www.cheapshark.com/api/1.0/stores",
            { headers }
        );

        if (!storesResponse.ok) {
            throw new Error("Could not retrieve stores");
        }

        const stores = await storesResponse.json();

        const updatedDeals = deals.map(function(game) {
            const store = stores.find(function(store) {
                return store.storeID === game.storeID;
            });

            return {
                ...game,
                storeName: store ? store.storeName : "Unknown Store"
            };
        });

        res.status(200).json(updatedDeals);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Could not retrieve game deals"
        });
    }
}