import React, { Component } from "react";
import '../BookVerse.css';

class AuthorInfo extends Component {
  render() {
    const { author } = this.props;

    if (!author)
      return (
        <div className="text-center mt-5 p-4 border rounded bg-light border-dashed">
          <p className="text-muted mb-0 italic">
            Select a book to reveal the author's profile
          </p>
        </div>
      );

    return (
      <div className="card border-0 shadow-lg mt-5 overflow-hidden animate-fade-in">
        <div className="row g-0">
          <div className="col-md-4 bg-primary d-flex align-items-center justify-content-center text-white p-4">
            <div className="text-center">
              <div
                className="rounded-circle bg-white text-primary d-inline-block p-3 mb-2"
                style={{
                  width: "60px",
                  height: "60px",
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                }}
              >
                {author.charAt(0)}
              </div>
              <h4 className="mb-0">{author}</h4>
            </div>
          </div>
          <div className="col-md-8">
            <div className="card-body p-4">
              <h5 className="fw-bold">Biography</h5>
              <p className="text-secondary">
                {author} is a renowned expert in their field with years of
                experience writing educational content for developers worldwide.
              </p>

              <h6 className="mt-4 fw-bold">Recommended Titles:</h6>
              <div className="d-flex gap-2">
                <span className="badge rounded-pill bg-outline-secondary border text-dark">
                  Java Basics
                </span>
                <span className="badge rounded-pill bg-outline-secondary border text-dark">
                  Python Guide
                </span>
                <span className="badge rounded-pill bg-outline-secondary border text-dark">
                  React Fundamentals
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default AuthorInfo;
