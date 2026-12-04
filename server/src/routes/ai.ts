import express from "express";
import { isAuth } from "../middlewares/isAuth.js";
import { analyzeResume, jobMatcher } from "../controllers/ai.js";

const router = express.Router();

router.post("/analyze", isAuth, analyzeResume);
router.post("/job-matcher", isAuth, jobMatcher);

export default router;