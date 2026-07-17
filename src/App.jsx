import { Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import BookList from "./components/BookList";
import BookDetails from "./components/BookDetails";
import Login from "./components/Login";
import Register from "./components/Register";
import Account from "./components/Account";

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>
          <img id="logo-image" src="books.png" alt="Library logo" />
          Library App
        </h1>
        <Navigation />
      </header>

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <div className="home-welcome">
                <h2>Welcome to Book Buddy!</h2>
                <p>
                  Please use the navigation bar above to browse our catalog or
                  log in to your account.
                </p>
              </div>
            }
          />
          <Route path="/books" element={<BookList />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
