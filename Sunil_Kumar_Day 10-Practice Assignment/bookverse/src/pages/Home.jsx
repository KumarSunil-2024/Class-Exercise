import { useEffect, useState } from "react";

export default function Home({ store }) {
  const [books, setBooks] = useState(store.getBooks());

  useEffect(() => {
    const update = () => setBooks([...store.getBooks()]);
    store.on("change", update);

    return () => store.removeListener("change", update);
  }, [store]);

  return (
    <div>
      <h2>Books</h2>
      {books.map((b, i) => (
        <p key={i}>
          {b.title} - {b.author} - ₹{b.price}
        </p>
      ))}
    </div>
  );
}