const express = require("express");
const router = express.Router();

const {
  generateQuestions,
  evaluateInterviewAnswer,
} = require("../controllers/interviewController");

router.post("/questions", generateQuestions);
router.post("/evaluate", evaluateInterviewAnswer);

module.exports = router;