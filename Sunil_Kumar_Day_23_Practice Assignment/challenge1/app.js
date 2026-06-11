const express = require("express");
const multer = require("multer");

const app = express();
const PORT = 3000;

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, file.originalname);
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  }
});

// Upload Route
app.post("/upload", upload.single("material"), (req, res) => {
  res.send(
    `File uploaded successfully: ${req.file.filename}`
  );
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});