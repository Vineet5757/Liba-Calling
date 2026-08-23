import { Router } from "express";
import { login, register, getUserHistory, addToHistory } from "../controllers/user.controller.js";

const router = Router();

router.post("/login", login);
router.post("/register", register);
router.get("/get_all_activity", getUserHistory);
router.post("/add_to_activity", addToHistory);

export default router;
