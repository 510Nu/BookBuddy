import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [book, setBook] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookDetails = async () => {
      try {
        const response = await fetch(
          `https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/books/${id}`,
          {
            headers: {
              "Content-Type": "application/json",
            },
          },
        );
        const result = await response.json();

        console.log("Single Book API Response:", result);

        if (result && result.book) {
          setBook(result.book);
        } else if (result && result.id) {
          setBook(result);
        } else {
          setError("Book data could not be parsed.");
        }
      } catch (err) {
        console.error("Fetch details error:", err);
        setError("Failed to fetch book details.");
      }
    };
    fetchBookDetails();
  }, [id]);

  if (error) {
    return (
      <section className="card details-section">
        <Link to="/books" className="back-link">
          ← Back to Catalog
        </Link>
        <p className="error-text" style={{ marginTop: "1rem" }}>
          {error}
        </p>
      </section>
    );
  }

  if (!book) return <p className="status-msg">Loading book details...</p>;

  return (
    <section className="card details-section">
      <Link to="/books" className="back-link">
        ← Back to Catalog
      </Link>
      <div className="details-layout" style={{ marginTop: "1.5rem" }}>
        <img
          src={book.coverimage}
          alt={book.title}
          className="details-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500&auto=format&fit=crop&q=60";
          }}
        />
        <div className="details-info">
          <h2>{book.title}</h2>
          <h3>By: {book.author}</h3>
          <p className="description">{book.description}</p>
          <div className="status-box">
            <span
              className={`badge ${book.available ? "available" : "unavailable"}`}
            >
              {book.available ? "Available to Borrow" : "Currently Checked Out"}
            </span>
          </div>
          {token ? (
            <button
              onClick={async () => {
                try {
                  const response = await fetch(
                    `https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/books/${id}`,
                    {
                      method: "PATCH",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                      },
                      body: JSON.stringify({ available: false }),
                    },
                  );
                  const patchResult = await response.json();
                  if (response.ok) {
                    setBook(patchResult.book || patchResult);
                    navigate("/account");
                  } else {
                    setError(patchResult.message || "Failed to reserve book.");
                  }
                } catch (err) {
                  setError("An error occurred during reservation.");
                }
              }}
              disabled={!book.available}
              className="reserve-btn"
            >
              {book.available ? "Reserve Book" : "Not Available"}
            </button>
          ) : (
            <p className="login-prompt">
              Please <Link to="/login">Log In</Link> or{" "}
              <Link to="/register">Register</Link> to reserve this book.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
