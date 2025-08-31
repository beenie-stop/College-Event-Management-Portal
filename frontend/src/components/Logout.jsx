import React from "react";
import { useNavigate } from "react-router-dom";
import '../css/Logout.css'

export default function Logout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove auth token
    localStorage.removeItem("token");

    // Redirect to login page
    navigate("/");
  };

  return (
    <button
      onClick={handleLogout}
      className="logout-btn"
    >
      Logout
    </button>
  );
}
