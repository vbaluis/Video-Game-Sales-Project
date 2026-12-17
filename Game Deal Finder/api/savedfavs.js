import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    try {
        const { game_id, game_title, game_image, store_name, deal_url } = req.body;

        if (!game_id || !game_title) {
            return res.status(400).json({
                error: "Game ID and Game Title are required"
            });
        }

        const { data, error } = await supabase
            .from("favorites")
            .upsert({
                game_id,
                game_title,
                game_image,
                store_name,
                deal_url
            }, {
                onConflict: "game_id"
            })
            .select();

        if (error) {
            throw error;
        }

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({
            error: "Could not save favorite"
        });
    }
}