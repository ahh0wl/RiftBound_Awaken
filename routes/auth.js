import express from "express";
import { login, loginResults } from "../controllers/authController.js";

const router = express.Router();
router.get("/login", login);
router.get("/loginresults", loginResults);

export default router;
