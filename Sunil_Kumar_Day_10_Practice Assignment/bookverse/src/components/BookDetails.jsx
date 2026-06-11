import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import withLoading from "./withLoading";

function BookDetails({ loading, setLoading }) {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:3001/books/${id}`)
      .then(res => res.json())
      .then(data => {
        setBook(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  return (
    <div className="page">
      {loading && <h3>Loading...</h3>}

      {!loading && book && (
        <>
          <h2>{book.title}</h2>
          <p>{book.author}</p>
        </>
      )}
    </div>
  );
}

export default withLoading(BookDetails);