import { Router } from "express";
import {
  getInteractionSummary,
  recordGiftOpen,
  recordQuizAnswer,
  recordQuizComplete,
  recordVisit,
} from "../controllers/interactionController.js";
import requireAdmin from "../middleware/adminAuth.js";

const router = Router();
router.post("/visit", recordVisit);
router.post("/gift", recordGiftOpen);
router.post("/quiz", recordQuizAnswer);
router.post("/quiz-complete", recordQuizComplete);
router.get("/summary", requireAdmin, getInteractionSummary);
export default router;
