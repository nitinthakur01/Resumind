import express from "express";
import { isAuth } from "../middlewares/isAuth.js";
import {
  analyzeResume,
  buildResume,
  generateInterview,
  jobMatcher,
} from "../controllers/ai.js";

const router = express.Router();

router.post("/analyze", isAuth, analyzeResume);
router.post("/job-matcher", isAuth, jobMatcher);
router.post("/interview", isAuth, generateInterview);
router.post("/resume-build", isAuth, buildResume);

export default router;
