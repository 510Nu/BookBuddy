import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Account() {
  const { token, user, fetchUserData } = useAuth();
  const [reservations, setReservations] = useState([]);

  const fetchReservations = async () => {
    if (!token) return;
    try {
      const response = await fetch(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/reservations",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const result = await response.json();

      console.log("Reservations API Response:", result);

      if (result && Array.isArray(result.reservation)) {
        setReservations(result.reservation);
      } else if (result && Array.isArray(result.reservations)) {
        setReservations(result.reservations);
      } else if (Array.isArray(result)) {
        setReservations(result);
      } else {
        setReservations([]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, [token]);

  const handleReturn = async (reservationId) => {
    try {
      const response = await fetch(
        `https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/reservations/${reservationId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (response.ok) {
        fetchReservations();
        fetchUserData(token);
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (!token) {
    return (
      <section className="card error-card">
        <h2>Authentication Required</h2>
        <p>You must be logged in to access your profile account details.</p>
        <div className="links-row">
          <Link to="/login" className="btn">
            Log In
          </Link>
          <span className="divider">or</span>
          <Link to="/register" className="btn secondary">
            Register
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="account-container">
      <section className="card profile-card">
        <h2>My Account Details</h2>
        {user ? (
          <div className="profile-details">
            <p>
              <strong>First Name:</strong> {user.firstname}
            </p>
            <p>
              <strong>Last Name:</strong> {user.lastname}
            </p>
            <p>
              <strong>Email Address:</strong> {user.email}
            </p>
          </div>
        ) : (
          <p className="status-msg">Loading profile details...</p>
        )}
      </section>

      <section className="card reservations-card">
        <h2>My Reserved Books ({reservations.length})</h2>
        {reservations.length > 0 ? (
          <ul className="reservations-list">
            {reservations.map((res) => (
              <li key={res.id} className="reservation-item">
                <div className="res-details">
                  <h4>{res.title}</h4>
                  <p>By {res.author}</p>
                </div>
                <button
                  className="return-btn"
                  onClick={() => handleReturn(res.id)}
                >
                  Return Book
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-msg">
            You have no books checked out at the moment.
          </p>
        )}
      </section>
    </div>
  );
}
