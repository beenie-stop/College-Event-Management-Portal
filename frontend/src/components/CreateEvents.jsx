import React, { useState, useEffect } from "react";
import axios from "axios";
import "../css/createEvent.css";

export default function CreateEvent() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: ""
  });

  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit event to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token"); // assuming you save JWT in localStorage
      await axios.post("http://localhost:5000/create", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage("✅ Event Created Successfully!");
      setFormData({
        title: "",
        description: "",
        date: "",
        time: "",
        location: ""
      });
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to create event");
    }
  };

  // Auto-hide message after 3s
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="create-container">
      {message && (
        <div className="message">
          <span>{message}</span>
          <button
            onClick={() => setMessage("")}
            style={{
              marginLeft: "10px",
              padding: "4px 10px",
              border: "none",
              borderRadius: "4px",
              background: "#007bff",
              color: "white",
              cursor: "pointer"
            }}
          >
            OK
          </button>
        </div>
      )}

      <form className="create-form" onSubmit={handleSubmit}>
        <h1 className="create-title">Create Event</h1>

        <input
          type="text"
          name="title"
          placeholder="Event Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Event Description"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="location"
          placeholder="Event Location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <button type="submit">Create Event</button>
      </form>
    </div>
  );
}
