import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [role, setRole] = useState("Software Engineer");
  const navigate = useNavigate();

  const startInterview = () => {
    navigate("/interview", {
      state: { role },
    });
  };

  return (
    <div>
      <h1>AI Interview Coach</h1>

      <select
  value={role}
  onChange={(e) => setRole(e.target.value)}
>
  <option value="">Select Role</option>

  <option value="Software Engineer">
    Software Engineer
  </option>

  <option value="AI/ML Engineer">
    AI/ML Engineer
  </option>

  <option value="Data Scientist">
    Data Scientist
  </option>

  <option value="Data Analyst">
    Data Analyst
  </option>

  <option value="Web Developer">
    Web Developer
  </option>

  <option value="HR Manager">
    HR Manager
  </option>

  <option value="Marketing">
    Marketing
  </option>

  <option value="Frontend Developer">
    Frontend Developer
  </option>

  <option value="Backend Developer">
    Backend Developer
  </option>

  <option value="Full Stack Developer">
    Full Stack Developer
  </option>

  <option value="Java Developer">
    Java Developer
  </option>

  <option value="Python Developer">
    Python Developer
  </option>

  <option value="C++ Developer">
    C++ Developer
  </option>

  <option value="DevOps Engineer">
    DevOps Engineer
  </option>

  <option value="Cyber Security Analyst">
    Cyber Security Analyst
  </option>

  <option value="Cloud Engineer">
    Cloud Engineer
  </option>

  <option value="Product Manager">
    Product Manager
  </option>

  <option value="Business Analyst">
    Business Analyst
  </option>
</select>

      <br /><br />

      <button onClick={startInterview}>
        Start Interview
      </button>
    </div>
  );
}

export default Home;