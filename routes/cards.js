import express from "express";
import { getCards } from "../controllers/cardsController.js";

const router = express.Router();
router.get("/cards", getCards);

export default router;