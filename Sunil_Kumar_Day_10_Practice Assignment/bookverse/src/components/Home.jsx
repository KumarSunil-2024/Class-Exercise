import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import withLoading from "./withLoading";
import DataProvider from "./DataProvider";

function Home({ setLoading }) {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:3001/books")
      .then(res => res.json())
      .then(data => {
        setBooks(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="page">
      <DataProvider render={(user) => <h2>Welcome, {user}</h2>} />
      {books.map(book => (
        <div key={book.id}>
          <Link to={`/book/${book.id}`}>{book.title}</Link>
        </div>
      ))}
    </div>
  );
}

export default withLoading(Home);