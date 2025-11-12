// 1. Importa librerie in formato ES Module
import express from "express";
import session from "express-session";
import authRoutes from "./routes/auth.js"; // importa le rotte Discord
import pool from "./db.js";


// 2. Crea il server Express
const app = express();
const port = 3000;



// 4. Middleware
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true
}));

app.use(express.static("public")); // serve file statici

app.use("/", authRoutes);

// 5. API carte
app.get("/api/cards", async (req, res) => {
  try {
    const result = await pool.query("SELECT image_url FROM artworks");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Errore sul server");
  }
});

// 6. Dati utente
app.get("/api/user", (req, res) => {
  if (req.session.user) {
    return res.json(req.session.user);  // Restituisce i dati dell'utente dalla sessione
  } else {
    return res.status(404).json({ message: "Utente non loggato" });
  }
});

app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Errore durante il logout");
    }
    res.clearCookie("connect.sid"); // Rimuove il cookie di sessione
    res.redirect("/"); // Redirige alla pagina principale
  });
});

// 6. Avvio server
app.listen(port, () => {
  console.log(`Server attivo su http://localhost:${port}`);
});
