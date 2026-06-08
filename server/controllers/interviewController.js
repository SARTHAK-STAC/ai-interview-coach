const {
  generateInterviewQuestions,
  evaluateAnswer,
} = require("../services/geminiService");

const generateQuestions = async (req, res) => {
  try {
    const { role } = req.body;

    const questions = await generateInterviewQuestions(role);

    res.json({
      success: true,
      questions,
    });
  } catch (error) {
  return `
Tell me about yourself?
What are your strengths?
Explain OOP.
What is a REST API?
Describe a challenging project.
`;
}
};

const evaluateInterviewAnswer = async (req, res) => {
  try {
    const { question, answer } = req.body;

    const feedback = await evaluateAnswer(
      question,
      answer
    );

    res.json({
      success: true,
      feedback,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  generateQuestions,
  evaluateInterviewAnswer,
};