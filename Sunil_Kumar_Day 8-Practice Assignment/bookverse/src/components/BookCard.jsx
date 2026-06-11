import React from "react";
import PropTypes from "prop-types";
import '../BookVerse.css';

const BookCard = ({ title, author, price, view, onSelect }) => {
  const isGrid = view === "grid";

  return (
    <div className={isGrid ? "col-md-4 col-sm-6 mb-4" : "col-12 mb-3"}>
      <div 
        className="card h-100 border-0 shadow-sm hover-shadow transition" 
        onClick={() => onSelect(author)}
        style={{ cursor: "pointer" }}
      >
        <div className="card-body">
          <h5 className="card-title fw-bold text-dark">{title}</h5>
          <p className="card-subtitle mb-2 text-muted">by {author}</p>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <span className="badge bg-light text-success fs-6">₹{price}</span>
            <button className="btn btn-outline-primary btn-sm">View Details</button>
          </div>
        </div>
      </div>
    </div>
  );
};

BookCard.propTypes = {
  title: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  view: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired
};

export default BookCard;