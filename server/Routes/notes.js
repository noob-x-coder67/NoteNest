const express = require("express");
const router = express.Router();
const pool = require("../db");

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, content, category, "date" FROM notes ORDER BY id DESC',
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT id, title, content, category, "date" FROM notes WHERE id = $1',
      [id],
    );
    if (result.rows.length === 0)
      return res.status(404).json({ error: "Note not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, content, category, date } = req.body;
    const result = await pool.query(
      'INSERT INTO notes (title, content, category, "date") VALUES ($1, $2, $3, $4) RETURNING *',
      [title, content, category, date],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update note
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, category } = req.body;
    const result = await pool.query(
      "UPDATE notes SET title = $1, content = $2, category = $3 WHERE id = $4 RETURNING *",
      [title, content, category, id],
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM notes WHERE id = $1", [id]);
    res.json({ message: "Note deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
