export default async function handler(req, res) {
    try {
        const response = await fetch(
            "https://www.cheapshark.com/api/1.0/deals?pageSize=10",
            {
                headers: {
                    "User-Agent": "GameDealFinder/1.0 (Student Project)"
                }
            }
        );

        if (!response.ok) {
            throw new Error("CheapShark API request failed");
        }

        const data = await response.json();

        res.status(200).json(data);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Could not retrieve game deals"
        });
    }
}
