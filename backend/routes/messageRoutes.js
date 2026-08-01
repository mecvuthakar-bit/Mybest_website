import { Router } from "express";
import { createLoveMessage, getLoveMessages } from "../controllers/messageController.js";
import requireAdmin from "../middleware/adminAuth.js";

const router = Router();
router.post("/", createLoveMessage);
router.get("/", requireAdmin, getLoveMessages);
export default router;
