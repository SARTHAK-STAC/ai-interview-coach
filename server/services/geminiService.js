const { GoogleGenAI } = require("@google/genai");

// Question Banks
const softwareEngineerQuestions = require("../data/softwareEngineer");
const aiMlQuestions = require("../data/aiMl");
const dataScienceQuestions = require("../data/dataScience");
const dataAnalystQuestions = require("../data/dataAnalyst");
const webDeveloperQuestions = require("../data/webDeveloper");

const frontendDeveloperQuestions = require("../data/frontendDeveloper");
const backendDeveloperQuestions = require("../data/backendDeveloper");
const fullStackDeveloperQuestions = require("../data/fullStackDeveloper");

const pythonDeveloperQuestions = require("../data/pythonDeveloper");
const javaDeveloperQuestions = require("../data/javaDeveloper");
const cppDeveloperQuestions = require("../data/cppDeveloper");

const devOpsEngineerQuestions = require("../data/devOpsEngineer");
const cyberSecurityQuestions = require("../data/cyberSecurity");
const cloudEngineerQuestions = require("../data/cloudEngineer");

const hrQuestions = require("../data/hr");
const marketingQuestions = require("../data/marketing");

const productManagerQuestions = require("../data/productManager");
const businessAnalystQuestions = require("../data/businessAnalyst");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateInterviewQuestions(role) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
contents: `
You are a senior interviewer at a top company.

Generate exactly 5 interview questions for a ${role}.

Requirements:
- 2 technical questions
- 2 behavioral questions
- 1 scenario/problem-solving question
- Questions should be realistic and commonly asked in interviews
- Different every time
- No numbering
- No explanations
- One question per line
`,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:");
    console.error(error);

    let pool = [];

    switch (role) {
      case "Software Engineer":
        pool = softwareEngineerQuestions;
        break;

      case "AI/ML Engineer":
        pool = aiMlQuestions;
        break;

      case "Data Scientist":
        pool = dataScienceQuestions;
        break;

      case "Data Analyst":
        pool = dataAnalystQuestions;
        break;

      case "Web Developer":
        pool = webDeveloperQuestions;
        break;

      case "Frontend Developer":
        pool = frontendDeveloperQuestions;
        break;

      case "Backend Developer":
        pool = backendDeveloperQuestions;
        break;

      case "Full Stack Developer":
        pool = fullStackDeveloperQuestions;
        break;

      case "Python Developer":
        pool = pythonDeveloperQuestions;
        break;

      case "Java Developer":
        pool = javaDeveloperQuestions;
        break;

      case "C++ Developer":
        pool = cppDeveloperQuestions;
        break;

      case "DevOps Engineer":
        pool = devOpsEngineerQuestions;
        break;

      case "Cyber Security Analyst":
        pool = cyberSecurityQuestions;
        break;

      case "Cloud Engineer":
        pool = cloudEngineerQuestions;
        break;

      case "HR Manager":
        pool = hrQuestions;
        break;

      case "Marketing":
        pool = marketingQuestions;
        break;

      case "Product Manager":
        pool = productManagerQuestions;
        break;

      case "Business Analyst":
        pool = businessAnalystQuestions;
        break;

      default:
        pool = [
          "Tell me about yourself.",
          "What are your strengths?",
          "Why should we hire you?",
          "Describe a challenge you faced.",
          "Where do you see yourself in 5 years?",
          "What motivates you?",
          "Describe a leadership experience.",
          "How do you handle pressure?",
          "What is your biggest achievement?",
          "What are your career goals?",
        ];
    }

    const shuffled = [...pool];

for (let i = shuffled.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
}

return shuffled.slice(0, 5).join("\n");
  }
}

async function evaluateAnswer(question, answer) {
  if (!answer || answer.trim() === "") {
    return "Please provide an answer before evaluation.";
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
You are an experienced interviewer.

Question:
${question}

Candidate Answer:
${answer}

Evaluate the answer professionally.

Return the response in this exact format:

Overall Score: X/10

Technical Accuracy:
(Assess correctness and depth)

Strengths:
- Point 1
- Point 2
- Point 3

Areas for Improvement:
- Point 1
- Point 2

Communication:
(Comment on clarity and confidence)

Interviewer Feedback:
(What would impress an interviewer)

Ideal Answer:
(Provide a strong sample answer)

Keep the feedback detailed but concise.
`,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Evaluation Error:");
    console.error(error);

    return `
Overall Score: 5/10

Technical Accuracy:
Basic attempt made.

Strengths:
- Attempted the question

Areas for Improvement:
- More detail required
- Better examples needed

Communication:
Answer is too brief.

Interviewer Feedback:
Explain concepts clearly and provide examples.

Ideal Answer:
Provide a structured answer with definitions, explanations, and examples.
`;
  }
}

module.exports = {
  generateInterviewQuestions,
  evaluateAnswer,
};