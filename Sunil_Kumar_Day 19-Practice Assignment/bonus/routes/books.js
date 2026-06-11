const express = require("express");
const { body, validationResult } = require("express-validator");

const router = express.Router();

let books = [
  {
    id: 1,
    title: "Node.js Guide",
    author: "John Smith",
  },
  {
    id: 2,
    title: "Express Fundamentals",
    author: "Jane Doe",
  },
];

// GET all books
router.get("/", (req, res) => {
  res.json(books);
});

// GET book by ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({
      error: "Book not found",
    });
  }

  res.json(book);
});

// POST new book
router.post(
  "/",
  [
    body("title").trim().notEmpty().withMessage("Title is required"),

    body("author").trim().notEmpty().withMessage("Author is required"),
  ],
  (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    const newBook = {
      id: books.length + 1,
      title: req.body.title,
      author: req.body.author,
    };

    books.push(newBook);

    res.status(201).json({
      message: "Book added successfully",
      book: newBook,
    });
  },
);

// PUT update book
router.put(
  "/:id",
  [
    body("title").trim().notEmpty().withMessage("Title is required"),

    body("author").trim().notEmpty().withMessage("Author is required"),
  ],
  (req, res) => {
    const id = parseInt(req.params.id);

    const book = books.find((b) => b.id === id);

    if (!book) {
      return res.status(404).json({
        error: "Book not found",
      });
    }

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    book.title = req.body.title;
    book.author = req.body.author;

    res.json({
      message: "Book updated successfully",
      book,
    });
  },
);

// DELETE book
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: "Book not found",
    });
  }

  const deletedBook = books.splice(index, 1);

  res.json({
    message: "Book deleted successfully",
    deletedBook,
  });
});

module.exports = router;
