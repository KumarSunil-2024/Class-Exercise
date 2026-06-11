const mongoose = require("mongoose");

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/BookVerseDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Author Schema
const authorSchema = new mongoose.Schema({
  name: String,
  nationality: String,
  birthYear: Number,
});

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  joinDate: Date,
});

// Book Schema
const bookSchema = new mongoose.Schema({
  title: String,
  genre: String,
  publicationYear: Number,
  authorId: Number,
  ratings: [
    {
      user: String,
      score: Number,
      comment: String,
    },
  ],
});

const Author = mongoose.model("Author", authorSchema);
const User = mongoose.model("User", userSchema);
const Book = mongoose.model("Book", bookSchema);

async function insertData() {
  try {
    // Insert Authors
    await Author.insertMany([
      {
        name: "J.K. Rowling",
        nationality: "British",
        birthYear: 1965,
      },
      {
        name: "Isaac Asimov",
        nationality: "American",
        birthYear: 1920,
      },
      {
        name: "George R.R. Martin",
        nationality: "American",
        birthYear: 1948,
      },
    ]);

    // Insert Users
    await User.insertMany([
      {
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        joinDate: new Date("2025-01-15"),
      },
      {
        name: "Priya Singh",
        email: "priya@gmail.com",
        joinDate: new Date("2025-03-20"),
      },
      {
        name: "Amit Kumar",
        email: "amit@gmail.com",
        joinDate: new Date("2025-05-10"),
      },
    ]);

    // Insert Books
    await Book.insertMany([
      {
        title: "Harry Potter and the Sorcerer's Stone",
        genre: "Fantasy",
        publicationYear: 1997,
        authorId: 1,
        ratings: [
          {
            user: "Rahul Sharma",
            score: 5,
            comment: "Amazing book",
          },
        ],
      },
      {
        title: "Foundation",
        genre: "Science Fiction",
        publicationYear: 1952,
        authorId: 2,
        ratings: [
          {
            user: "Amit Kumar",
            score: 5,
            comment: "Classic Sci-Fi",
          },
        ],
      },
      {
        title: "A Game of Thrones",
        genre: "Fantasy",
        publicationYear: 1996,
        authorId: 3,
        ratings: [
          {
            user: "Priya Singh",
            score: 5,
            comment: "Epic fantasy",
          },
        ],
      },
    ]);

    console.log("Data inserted successfully!");
    mongoose.connection.close();
  } catch (error) {
    console.error(error);
  }
}

insertData();
