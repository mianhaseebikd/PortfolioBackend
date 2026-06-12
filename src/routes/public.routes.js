import { Router } from "express";
import { getPublicContent, submitContactMessage, subscribeNewsletter } from "../controllers/public.controller.js";
import { trackPageView } from "../controllers/analytics.controller.js";

const router = Router();

router.get("/content", getPublicContent);
router.post("/contact", submitContactMessage);
router.post("/newsletter", subscribeNewsletter);
router.post("/track", trackPageView);

export default router;
