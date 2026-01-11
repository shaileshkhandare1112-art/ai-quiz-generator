import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/generate-quiz", async (req, res) => {
  try {
    const { topic, difficulty } = req.body;

    const prompt = `
Generate 5 multiple-choice questions on "${topic}".
Difficulty: ${difficulty}.

RULES (VERY IMPORTANT):
- Each question must have exactly 4 options
- The "answer" value MUST be copied EXACTLY from one of the options
- Do NOT use A/B/C/D
- Do NOT add explanations
- Do NOT add extra text

Return ONLY valid JSON array in this format:
[
  {
    "question": "string",
    "options": ["option1", "option2", "option3", "option4"],
    "answer": "option2"
  }
]
`;



    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    let raw = response.choices[0].message.content;

// Extract JSON array safely
raw = raw.slice(raw.indexOf("["), raw.lastIndexOf("]") + 1);

const quiz = JSON.parse(raw);

    res.json(quiz);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Quiz generation failed" });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
