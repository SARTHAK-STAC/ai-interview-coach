import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../services/api";

function Interview() {
  const location = useLocation();
  const role = location.state?.role;

  const [questions, setQuestions] = useState("");
  const [loading, setLoading] = useState(true);

  const [answers, setAnswers] = useState({});
  const [feedbacks, setFeedbacks] = useState({});

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const res = await API.post("/questions", {
        role,
      });

      setQuestions(res.data.questions);
    } catch (error) {
      console.error("ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  const evaluateAnswer = async (question, index) => {
    try {
      const res = await API.post("/evaluate", {
        question,
        answer: answers[index] || "",
      });

      setFeedbacks((prev) => ({
        ...prev,
        [index]: res.data.feedback,
      }));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        width: "95%",
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        Interview Page
      </h1>

      <h2
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        Role: {role}
      </h2>

      {loading ? (
        <p style={{ textAlign: "center" }}>
          Generating Questions...
        </p>
      ) : (
        <div>
          {questions
            .split("\n")
            .filter((q) => q.trim())
            .map((question, index) => (
              <div
                key={index}
                style={{
                  width: "100%",
                  minHeight: "420px",
                  marginBottom: "50px",
                  padding: "40px",
                  border: "1px solid #ddd",
                  borderRadius: "20px",
                  boxSizing: "border-box",
                }}
              >
                <h2
                  style={{
                    textAlign: "center",
                    marginBottom: "20px",
                  }}
                >
                  Question {index + 1}
                </h2>

                <p
                  style={{
                    fontSize: "28px",
                    fontWeight: "600",
                    textAlign: "center",
                    marginBottom: "30px",
                  }}
                >
                  {question}
                </p>

                <textarea
                  rows="8"
                  placeholder="Type your answer here..."
                  value={answers[index] || ""}
                  onChange={(e) =>
                    setAnswers({
                      ...answers,
                      [index]: e.target.value,
                    })
                  }
                  style={{
                    width: "100%",
                    padding: "15px",
                    fontSize: "16px",
                    marginBottom: "20px",
                    boxSizing: "border-box",
                  }}
                />

                <div
                  style={{
                    textAlign: "center",
                  }}
                >
                  <button
                    onClick={() =>
                      evaluateAnswer(question, index)
                    }
                    style={{
                      padding: "12px 30px",
                      fontSize: "16px",
                      cursor: "pointer",
                    }}
                  >
                    Evaluate Answer
                  </button>
                </div>

                {feedbacks[index] && (
                  <div
                    style={{
                      marginTop: "25px",
                      padding: "20px",
                      border: "1px solid #555",
                      borderRadius: "10px",
                    }}
                  >
                    <h3>AI Feedback</h3>

                    <pre
                      style={{
                        whiteSpace: "pre-wrap",
                        fontFamily: "inherit",
                      }}
                    >
                      {feedbacks[index]}
                    </pre>
                  </div>
                )}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default Interview;