import React, { useState } from "react";
import BookCard from "./BookCard";
import "../BookVerse.css";

const BookList = () => {
  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");

  const books = [
    { id: 1, title: "Java Basics", author: "John Smith", price: 499 },
    { id: 2, title: "Python Programming", author: "Alice Johnson", price: 399 },
    { id: 3, title: "Ruby Essentials", author: "David Miller", price: 299 },
    { id: 4, title: "HTML & Web Design", author: "Chris Brown", price: 199 },
    { id: 5, title: "CSS Mastery", author: "Emma Wilson", price: 249 },
    { id: 6, title: "JavaScript Guide", author: "Michael Lee", price: 349 },
    {
      id: 7,
      title: "React for Beginners",
      author: "Sophia Taylor",
      price: 599,
    },
    {
      id: 8,
      title: "Node.js in Practice",
      author: "Daniel Anderson",
      price: 450,
    },
    {
      id: 9,
      title: "Data Structures in C++",
      author: "Robert Thomas",
      price: 550,
    },
    {
      id: 10,
      title: "Full Stack Development",
      author: "Olivia Martin",
      price: 699,
    },
  ];

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <h2>Featured Books</h2>

      <div className="controls">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <button
          onClick={() => setView("grid")}
          className={`btn ${view === "grid" ? "btn-active" : "btn-inactive"}`}
        >
          Grid View
        </button>

        <button
          onClick={() => setView("list")}
          className={`btn ${view === "list" ? "btn-active" : "btn-inactive"}`}
        >
          List View
        </button>
      </div>

      <div className={view === "grid" ? "grid-layout" : "list-layout"}>
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard key={book.id} {...book} view={view} />
          ))
        ) : (
          <p>No books found matching "{search}"</p>
        )}
      </div>
    </div>
  );
};

export default BookList;
