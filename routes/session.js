import express from "express";
import { getUser, logout } from "../controllers/sessionController.js";

const router = express.Router();
router.get("/user", getUser);
router.get("/logout", logout);

export default router;
