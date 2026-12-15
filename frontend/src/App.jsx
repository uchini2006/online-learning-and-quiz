import React, { useEffect, useState } from "react";

const API = "http://localhost:5000/api";

const lessons = {
  1: [
    ["HTML Structure", "HTML gives a webpage its structure. Elements such as headings, paragraphs, links and images are written using tags."],
    ["CSS Styling", "CSS controls the appearance of HTML elements, including colors, spacing, fonts, borders and layout."],
    ["Layout Basics", "Use box model properties such as margin, padding, width and display to arrange content on the page."]
  ],
  2: [
    ["Variables", "Use let and const to store values. let allows reassignment; const creates a binding that cannot be reassigned."],
    ["Functions", "Functions are reusable blocks of code. They accept parameters, perform work and may return a value."],
    ["DOM Basics", "The DOM represents a webpage as objects. JavaScript can select elements and change their content or styles."]
  ],
  3: [
    ["Python Syntax", "Python uses indentation to group code. Statements normally appear on separate lines without semicolons."],
    ["Variables and Types", "Variables store values without a separate type declaration. Common types include integers, floats, strings and lists."],
    ["Functions and Output", "The def keyword creates a function. The print() function displays text or values in the output."]
  ]
};

export default function App() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [showLessons, setShowLessons] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/courses`)
      .then(res => {
        if (!res.ok) throw new Error("Unable to load courses");
        return res.json();
      })
      .then(setCourses)
      .catch(() => setError("Backend connect aagala. Backend server run pannunga."));
  }, []);

  function viewLessons(course) {
    setError("");
    setResult(null);
    setAnswers({});
    setSelectedCourse(course);
    setShowLessons(true);
  }

  async function startQuiz(course) {
    setError("");
    setResult(null);
    setAnswers({});
    setShowLessons(false);
    setSelectedCourse(course);
    try {
      const response = await fetch(`${API}/courses/${course.id}/questions`);
      if (!response.ok) throw new Error("Quiz load failed");
      setQuestions(await response.json());
    } catch {
      setError("Questions load aagala. Please try again.");
    }
  }

  async function submitQuiz() {
    const formattedAnswers = Object.entries(answers).map(([questionId, selectedOption]) => ({
      questionId: Number(questionId),
      selectedOption
    }));
    try {
      const response = await fetch(`${API}/courses/${selectedCourse.id}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: formattedAnswers })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Submission failed");
      setResult(data);
    } catch {
      setError("Result submit panna mudiyala. Try again.");
    }
  }

  function goHome() {
    setSelectedCourse(null);
    setQuestions([]);
    setAnswers({});
    setResult(null);
    setShowLessons(false);
    setError("");
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">Learn<span>Hub</span></div>
        <span className="tagline">Learn something new every day</span>
      </header>

      <main className="container">
        {!selectedCourse ? (
          <>
            <section className="hero">
              <p className="eyebrow">ONLINE LEARNING PLATFORM</p>
              <h1>Build your skills.<br /><span>Test your knowledge.</span></h1>
              <p>Explore beginner-friendly courses and practise with quizzes.</p>
            </section>
            <div className="section-heading">
              <div><p className="eyebrow">START LEARNING</p><h2>Available Courses</h2></div>
              <span>{courses.length} courses</span>
            </div>
            <div className="course-grid">
              {courses.map(course => (
                <article className="course-card" key={course.id}>
                  <div className="course-icon">✦</div>
                  <p className="category">{course.category}</p>
                  <h3>{course.title}</h3>
                  <p className="description">{course.description}</p>
                  <button onClick={() => viewLessons(course)}>View Lessons</button>
                </article>
              ))}
            </div>
          </>
        ) : (
          <section className="quiz-panel">
            <button className="back-button" onClick={goHome}>← All courses</button>
            <p className="eyebrow">KNOWLEDGE CHECK</p>
            <h2>{selectedCourse.title} Quiz</h2>
            {showLessons ? (
              <div className="lesson-list">
                {(lessons[selectedCourse.id] || []).map(([title, explanation], index) => (
                  <article className="lesson" key={title}>
                    <span className="lesson-number">{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{explanation}</p>
                    </div>
                  </article>
                ))}
                <button onClick={() => startQuiz(selectedCourse)}>Start Quiz →</button>
              </div>
            ) : result ? (
              <div className="result">
                <div className="result-icon">✓</div>
                <h3>Quiz completed!</h3>
                <p className="score">{result.score} / {result.totalQuestions}</p>
                <p>{result.message}</p>
                <button onClick={goHome}>Back to Courses</button>
              </div>
            ) : (
              <>
                {questions.map((q, index) => (
                  <div className="question" key={q.id}>
                    <h3>{index + 1}. {q.question_text}</h3>
                    {["A", "B", "C", "D"].map(letter => (
                      <label className="option" key={letter}>
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          checked={answers[q.id] === letter}
                          onChange={() => setAnswers(prev => ({ ...prev, [q.id]: letter }))}
                        />
                        {q[`option_${letter.toLowerCase()}`]}
                      </label>
                    ))}
                  </div>
                ))}
                {questions.length > 0 && <button onClick={submitQuiz}>Submit Quiz</button>}
                {questions.length === 0 && !error && <p>Loading questions...</p>}
              </>
            )}
          </section>
        )}
        {error && <p className="error">{error}</p>}
      </main>
      <footer>LearnHub · Online Learning & Quiz Platform</footer>
    </div>
  );
}