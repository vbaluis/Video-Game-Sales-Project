import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

export default async function handler(req, res) {
    try {
        const { data, error } = await supabase
            .from("favorites")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Supabase error:", error);
            return res.status(500).json({
                error: error.message
            });
        }

        res.status(200).json(data);

    } catch (error) {
        console.error("Server error:", error);

        res.status(500).json({
            error: error.message
        });
    }
}