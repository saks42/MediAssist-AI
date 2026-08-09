import { useState } from "react";
import "../App.css";

function Recommendation({ onBack }) {
  const [symptoms, setSymptoms] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Female");
  const [result, setResult] = useState(null);
  const [aiGuidance, setAiGuidance] = useState("");
  const [loading, setLoading] = useState(false);

  const getRecommendation = async () => {
    if (!symptoms.trim() || !age) {
      alert("Please enter your age and symptoms.");
      return;
    }

    setLoading(true);
    setResult(null);
    setAiGuidance("");

    try {
      const symptomList = symptoms
        .split(",")
        .map((item) => item.trim())
        .filter((item) => item.length > 0);

      const response = await fetch(
        "http://127.0.0.1:8000/recommend",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            symptoms: symptomList,
            age: Number(age),
            gender: gender,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Recommendation failed"
        );
      }

      setResult(data.recommendation);
      setAiGuidance(data.ai_guidance || "");

    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="recommendation-page">

      {/* Navbar */}
      <nav className="dashboard-nav">

        <div className="dashboard-logo">
          🩺 MediAssist AI
        </div>

        <button
          className="back-button"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>

      </nav>


      {/* Main */}
      <main className="recommendation-container">

        {/* Header */}
        <div className="recommendation-header">

          <div className="recommendation-icon">
            🤖
          </div>

          <h1>
            Health Recommendation
          </h1>

          <p>
            Enter your symptoms to receive general healthcare
            department guidance.
          </p>

        </div>


        {/* Input Card */}
        <div className="recommendation-card">

          <div className="form-group">

            <label>
              Age
            </label>

            <input
              type="number"
              placeholder="Enter your age"
              value={age}
              onChange={(e) =>
                setAge(e.target.value)
              }
              min="1"
              max="120"
            />

          </div>


          <div className="form-group">

            <label>
              Gender
            </label>

            <select
              value={gender}
              onChange={(e) =>
                setGender(e.target.value)
              }
            >
              <option value="Female">
                Female
              </option>

              <option value="Male">
                Male
              </option>

              <option value="Other">
                Other
              </option>
            </select>

          </div>


          <div className="form-group">

            <label>
              Symptoms
            </label>

            <textarea
              placeholder="Example: fever, cough, sore throat"
              value={symptoms}
              onChange={(e) =>
                setSymptoms(e.target.value)
              }
              rows="5"
            />

            <small>
              Separate multiple symptoms using commas.
            </small>

          </div>


          <button
            className="recommendation-button"
            onClick={getRecommendation}
            disabled={loading}
          >
            {loading
              ? "Analyzing..."
              : "Get Recommendation"}
          </button>

        </div>


        {/* Result */}
        {result && (
          <div className="recommendation-result">

            <h2>
              Recommendation Result
            </h2>


            <div className="result-grid">

              <div className="result-box">
                <span>
                  Department
                </span>

                <strong>
                  {result.department}
                </strong>
              </div>


              <div className="result-box">
                <span>
                  Doctor Type
                </span>

                <strong>
                  {result.doctor_type}
                </strong>
              </div>


              <div className="result-box">
                <span>
                  Priority
                </span>

                <strong>
                  {result.priority}
                </strong>
              </div>


              <div className="result-box">
                <span>
                  Suggested Tests
                </span>

                <strong>
                  {result.suggested_tests &&
                  result.suggested_tests.length > 0
                    ? result.suggested_tests.join(", ")
                    : "No specific tests suggested"}
                </strong>
              </div>

            </div>


            {/* AI Guidance */}
            {aiGuidance && (
              <div className="ai-guidance">

                <h3>
                  🤖 MediAssist AI Guidance
                </h3>

                <p>
                  {aiGuidance}
                </p>

              </div>
            )}


            {/* Disclaimer */}
            <div className="medical-note">

              <strong>
                Important:
              </strong>{" "}

              This system provides general
              informational guidance and does not
              replace professional medical advice
              or diagnosis.

            </div>

          </div>
        )}

      </main>

    </div>
  );
}

export default Recommendation;