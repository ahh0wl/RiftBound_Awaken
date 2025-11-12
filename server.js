import express from "express";
import session from "express-session";
import authRoutes from "./routes/auth.js";
import sessionRoutes from "./routes/session.js";
import cardsRoutes from "./routes/cards.js";

const app = express();
const port = 3000;

// Middleware sessione
app.use(session({
  secret: process.env.SESSION_SECRET || "secret_dev_key",
  resave: false,
  saveUninitialized: true
}));

// File statici
app.use(express.static("public"));

// Rotte
app.use("/", authRoutes);
app.use("/api", sessionRoutes);
app.use("/api", cardsRoutes);

// Avvio server
app.listen(port, () => {
  console.log(`Server attivo su http://localhost:${port}`);
});
