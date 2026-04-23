import db from "../config/db.js";

export const saveResult = async (req, res) => {
  const { user_id, exam_id, score } = req.body;

  try {
    await db.query(
      "INSERT INTO results (user_id, exam_id, score) VALUES (?, ?, ?)",
      [user_id, exam_id, score]
    );

    res.json({ message: "Result saved" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getResults = async (req, res) => {
  const userId = req.params.userId;

  try {
    const [rows] = await db.query(
      "SELECT * FROM results WHERE user_id = ?",
      [userId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};