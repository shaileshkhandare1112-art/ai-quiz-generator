import { useState } from "react";

export default function QuizForm() {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [quiz, setQuiz] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  

  const generateQuiz = async () => {
    const res = await fetch("http://localhost:5000/api/generate-quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, difficulty }),
    });
    const data = await res.json();
    setQuiz(data);
    setAnswers({});
    setScore(null);
  };

  const selectAnswer = (qIndex, option) => {
    setAnswers({ ...answers, [qIndex]: option });
  };

  const submitQuiz = () => {
    let temp = 0;
    quiz.forEach((q, i) => {
      if (answers[i]?.trim() === q.answer?.trim()) temp++;
    });
    setScore(temp);
  };

  return (
    <div className="card shadow-lg p-4">
      <h3 className="text-center mb-4 fw-bold text-primary">
        AI Quiz Generator
      </h3>

      {/* FORM */}
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Enter topic (e.g. Data Structures)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>

        <div className="col-md-2 d-grid">
          <button
            className="btn btn-primary"
            onClick={generateQuiz}
          >
            Generate
          </button>
        </div>
      </div>

      {/* QUIZ */}
      {score === null &&
        quiz.map((q, i) => (
          <div key={i} className="mb-4">
            <p className="fw-semibold">
              {i + 1}. {q.question}
            </p>
            {q.options.map((o) => (
              <div className="form-check" key={o}>
                <input
                  className="form-check-input"
                  type="radio"
                  name={`q-${i}`}
                  onChange={() => selectAnswer(i, o)}
                />
                <label className="form-check-label">
                  {o}
                </label>
              </div>
            ))}
          </div>
        ))}

      {/* SUBMIT */}
      {quiz.length > 0 && score === null && (
        <div className="d-grid">
          <button
            className="btn btn-success btn-lg"
            onClick={submitQuiz}
          >
            Submit Quiz
          </button>
        </div>
      )}

      {/* RESULT */}
      {score !== null && (
        <div className="alert alert-info text-center mt-4">
          <h4 className="fw-bold">
            Your Score: {score} / {quiz.length}
          </h4>
          <p>
            {score >= quiz.length / 2
              ? "Great job! 🎉"
              : "Keep practicing! 💪"}
          </p>
        </div>
      )}
    </div>
  );
}
