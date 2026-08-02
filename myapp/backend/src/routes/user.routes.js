import { Router } from "express";
import { login, register } from "../controllers/user.controller.js";

const router = Router();

router.post("/login", login);
router.post("/register", register);
router.post("/add_to_activity", (_req, res) => {
  res.status(501).json({ message: "Not implemented yet" });
});
router.get("/get_all_activity", (_req, res) => {
  res.status(501).json({ message: "Not implemented yet" });
});

export default router;
