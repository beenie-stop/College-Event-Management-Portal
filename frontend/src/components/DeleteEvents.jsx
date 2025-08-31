import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/delete.css";

export default function DeleteEvent() {
  const [events, setEvents] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch all events
  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/allevent");
      setEvents(res.data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Delete event
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token"); // assuming JWT stored
      await axios.delete(`http://localhost:5000/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setMessage("✅ Event deleted successfully!");
      setEvents(events.filter((event) => event._id !== id)); // remove from UI
    } catch (error) {
      console.error("Error deleting event:", error);
      setMessage("❌ Failed to delete event");
    }
  };

  return (
    <div className="delete-container">
      <h1 className="delete-title">Manage Events</h1>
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
     

      <div className="event-list">
        {events.length > 0 ? (
          events.map((event) => (
            <div key={event._id} className="event-card">
              <h2>{event.title}</h2>
              <p>{event.description}</p>
              <p><b>Date:</b> {new Date(event.date).toLocaleDateString()}</p>
              <p><b>Time:</b> {event.time}</p>
              <p><b>Location:</b> {event.location}</p>

              <button
                className="delete-btn"
                onClick={() => handleDelete(event._id)}
              >
                🗑️ Delete
              </button>
            </div>
          ))
        ) : (
          <p>No events available.</p>
        )}
      </div>
    </div>
  );
}
