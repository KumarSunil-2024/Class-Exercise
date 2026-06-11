import React, { useState, useRef } from "react";
import BookCard from "./BookCard";
import AuthorInfo from "./AuthorInfo";
import '../BookVerse.css';

const BookList = () => {
  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");
  const [selectedAuthor, setSelectedAuthor] = useState(null);

  const inputRef = useRef();

  const books = [
    { id: 1, title: "Java Basics", author: "John Smith", price: 499 },
    { id: 2, title: "Python Programming", author: "Alice Johnson", price: 399 },
    { id: 3, title: "React Guide", author: "Sophia Taylor", price: 599 },
  ];

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <h1 className="fw-black text-primary m-0">
          Book<span className="text-dark">Verse</span>
        </h1>
        <div className="btn-group shadow-sm">
          <button
            className={`btn ${view === "grid" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setView("grid")}
          >
            Grid
          </button>
          <button
            className={`btn ${view === "list" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setView("list")}
          >
            List
          </button>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-lg-6 mx-auto">
          <div className="input-group shadow-sm">
            <input
              ref={inputRef}
              type="text"
              className="form-control border-0 p-3"
              placeholder="Search for books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              className="btn btn-dark px-4"
              onClick={() => inputRef.current.focus()}
            >
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              {...book}
              view={view}
              onSelect={setSelectedAuthor}
            />
          ))
        ) : (
          <div className="text-center py-5">
            <p className="text-muted">No books found matching your search.</p>
          </div>
        )}
      </div>

      <AuthorInfo author={selectedAuthor} />
    </div>
  );
};

export default BookList;
