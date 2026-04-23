import express from "express";
import {
  getExams,
  getQuestions,
} from "../controllers/examController.js";

const router = express.Router();

router.get("/", getExams);
router.get("/:id", getQuestions);

export default router;