const express = require("express");
const bookRouter = require("./routes/books");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to BookStore API");
});

// Book Routes
app.use("/books", bookRouter);

// Test Error Route (optional)
app.get("/error", (req, res, next) => {
  next(new Error("Something went wrong"));
});

/* ==========================
   404 Handler
   ========================== */
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

/* ==========================
   Global Error Handler
   ========================== */
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    error: "Internal Server Error",
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
