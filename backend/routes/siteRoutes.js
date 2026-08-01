import { Router } from "express";
import { getSiteContent, updateSiteContent } from "../controllers/siteController.js";
import requireAdmin from "../middleware/adminAuth.js";

const router = Router();
router.get("/", getSiteContent);
router.put("/", requireAdmin, updateSiteContent);
export default router;
