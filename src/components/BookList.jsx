import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch(
          "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/books",
        );
        const result = await response.json();

        console.log("API Response:", result);

        if (Array.isArray(result)) {
          setBooks(result);
        } else if (result && Array.isArray(result.books)) {
          setBooks(result.books);
        } else {
          setBooks([]);
        }
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };
    fetchBooks();
  }, []);

  const safeBooks = books || [];

  const filteredBooks = safeBooks.filter((book) => {
    const title = book.title ? book.title.toLowerCase() : "";
    const author = book.author ? book.author.toLowerCase() : "";
    const searchTerm = search.toLowerCase();
    return title.includes(searchTerm) || author.includes(searchTerm);
  });

  return (
    <section className="catalog-section">
      <h2>Library Catalog</h2>
      <input
        type="text"
        placeholder="Search books by title or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />
      <div className="books-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <div key={book.id} className="book-card">
              <img
                src={book.coverimage}
                alt={book.title}
                className="book-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500&auto=format&fit=crop&q=60";
                }}
              />
              <div className="book-info">
                <h3>{book.title}</h3>
                <p className="book-author">By: {book.author}</p>
                <span
                  className={`badge ${book.available ? "available" : "unavailable"}`}
                >
                  {book.available ? "Available" : "Checked Out"}
                </span>
                <Link to={`/books/${book.id}`} className="details-link">
                  View Details
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="status-msg">No books found.</p>
        )}
      </div>
    </section>
  );
}
