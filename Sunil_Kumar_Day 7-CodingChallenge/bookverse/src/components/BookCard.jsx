import React from "react";
import "../BookVerse.css";

const BookCard = ({ title, author, price, view }) => {
  const isGrid = view === "grid";

  return (
    <div className={`book-card ${isGrid ? "grid-card" : "list-card"}`}>
      <h3 className="book-title">{title}</h3>
      <p className="book-author"><strong>Author:</strong> {author}</p>
      <p className="book-price">₹{price}</p>
    </div>
  );
};

export default BookCard;