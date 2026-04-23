import db from "../config/db.js";

export const getExams = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM exams");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getQuestions = async (req, res) => {
  const examId = req.params.id;

  try {
    const [rows] = await db.query(
      "SELECT * FROM questions WHERE exam_id = ?",
      [examId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};