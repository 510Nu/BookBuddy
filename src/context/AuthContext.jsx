import { createContext, useContext, useEffect, useState } from "react";

const API_BASE_URL = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("book_buddy_token");
    if (savedToken) {
      setToken(savedToken);
      fetchUserData(savedToken);
    }
  }, []);

  const fetchUserData = async (authToken) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/me`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      });
      const result = await response.json();
      if (response.ok) {
        setUser(result);
      } else {
        logout();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const login = (newToken) => {
    setToken(newToken);
    localStorage.setItem("book_buddy_token", newToken);
    fetchUserData(newToken);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("book_buddy_token");
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, fetchUserData }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
