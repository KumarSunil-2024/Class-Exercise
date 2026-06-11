const express = require("express");

const app = express();

app.use(express.json()); // Parse JSON body

let books = [
  { id: 1, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
  { id: 2, title: "Node.js Design Patterns", author: "Mario Casciaro" },
];

// Get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// Get book by ID
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id); // Get book id

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  res.json(book); // Return single book
});

// Add new book
app.post("/books", (req, res) => {
  const { title, author } = req.body;

  // Validate book data
  if (!title || !author) {
    return res.status(400).json({
      message: "Title and author required",
    });
  }

  const newBook = {
    id: books.length + 1,
    title,
    author,
  };

  books.push(newBook);

  res.status(201).json(newBook);
});

// Update existing book
app.put("/books/:id", (req, res) => {
  const id = Number(req.params.id); // Get book id

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;

  res.json(book); // Return updated book
});

// Delete book
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id); // Get book id

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  books = books.filter((b) => b.id !== id);

  res.json({
    message: "Book deleted",
  });
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
