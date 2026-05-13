import express from "express";
import { pool } from "../db.js";

const router = express.Router();

/* Get all books ordered by newest first */
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM books ORDER BY created_at DESC"
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Failed to fetch books:", err.message);
    res.status(500).json({ error: "Failed to fetch books" });
  }
});

/* Get a single book by its UUID */
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM books WHERE id = $1",
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Failed to fetch book:", err.message);
    res.status(500).json({ error: "Failed to fetch book" });
  }
});

/* Add a new book from the admin inventory page */
router.post("/", async (req, res) => {
  const { title, author, price, description, cover_image, stock } = req.body;
  if (!title || !author || !price) {
    return res.status(400).json({ error: "title, author and price are required" });
  }
  try {
    const result = await pool.query(
      `INSERT INTO books (title, author, price, description, cover_image, stock)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [title, author, price, description || null, cover_image || null, stock || 0]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Failed to add book:", err.message);
    res.status(500).json({ error: "Failed to add book" });
  }
});

/* Update a book's details or stock level */
router.put("/:id", async (req, res) => {
  const { title, author, price, description, cover_image, stock } = req.body;
  try {
    const result = await pool.query(
      `UPDATE books
       SET title = $1, author = $2, price = $3, description = $4,
           cover_image = $5, stock = $6
       WHERE id = $7
       RETURNING *`,
      [title, author, price, description, cover_image, stock, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Failed to update book:", err.message);
    res.status(500).json({ error: "Failed to update book" });
  }
});

/* Delete a book from inventory */
router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM books WHERE id = $1", [req.params.id]);
    res.json({ message: "Book deleted" });
  } catch (err) {
    console.error("Failed to delete book:", err.message);
    res.status(500).json({ error: "Failed to delete book" });
  }
});

export default router;
