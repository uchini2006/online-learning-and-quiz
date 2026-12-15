import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./db.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Online Learning & Quiz API is running" });
});

app.get("/api/courses", async (_req, res) => {
  try {
    const [courses] = await db.query(
      "SELECT id, title, description, category FROM courses ORDER BY id"
    );
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: "Could not load courses" });
  }
});

app.get("/api/courses/:id/questions", async (req, res) => {
  try {
    const courseId = Number(req.params.id);
    if (!Number.isInteger(courseId)) {
      return res.status(400).json({ message: "Invalid course id" });
    }
    // Correct answers are intentionally not sent to the browser.
    const [questions] = await db.query(
      `SELECT id, question_text, option_a, option_b, option_c, option_d
       FROM questions WHERE course_id = ? ORDER BY id`,
      [courseId]
    );
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: "Could not load quiz questions" });
  }
});

app.post("/api/courses/:id/submit", async (req, res) => {
  try {
    const courseId = Number(req.params.id);
    const answers = req.body.answers;

    if (!Number.isInteger(courseId) || !Array.isArray(answers)) {
      return res.status(400).json({ message: "Invalid submission" });
    }

    const [questions] = await db.query(
      "SELECT id, correct_option FROM questions WHERE course_id = ?",
      [courseId]
    );

    let score = 0;
    for (const question of questions) {
      const submitted = answers.find(
        answer => Number(answer.questionId) === question.id
      );
      if (submitted && submitted.selectedOption === question.correct_option) {
        score += 1;
      }
    }

    res.json({
      totalQuestions: questions.length,
      score,
      message: `You scored ${score} out of ${questions.length}`
    });
  } catch (error) {
    res.status(500).json({ message: "Could not submit quiz" });
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running at http://localhost:${port}`));