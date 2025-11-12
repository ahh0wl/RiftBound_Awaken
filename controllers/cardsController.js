import pool from "../db.js";

export const getCards = async (req, res) => {
  try {
    const result = await pool.query("SELECT image_url FROM artworks");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Errore sul server");
  }
};
