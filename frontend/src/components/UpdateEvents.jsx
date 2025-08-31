import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/updateEvent.css";

export default function UpdateEvent() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: ""
  });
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

  // When selecting an event, load its data into form
  const handleSelect = (event) => {
    setSelectedEvent(event._id);
    setForm({
      title: event.title,
      description: event.description,
      date: event.date.split("T")[0], // format YYYY-MM-DD
      time: event.time,
      location: event.location
    });
  };

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit updated event
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token"); // assuming JWT
      const res = await axios.patch(
        `http://localhost:5000/update/${selectedEvent}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("✅ Event updated successfully!");
      setEvents(
        events.map((ev) => (ev._id === selectedEvent ? res.data : ev))
      );
      setSelectedEvent(null); // reset
    } catch (error) {
      console.error("Error updating event:", error);
      setMessage("❌ Failed to update event");
    }
  };

  return (
    <div className="update-container">
      <h1 className="update-title">Update Event</h1>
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
        {events.map((event) => (
          <div key={event._id} className="event-card">
            <h2>{event.title}</h2>
            <p>{event.description}</p>
            <p>
              <b>Date:</b> {new Date(event.date).toLocaleDateString()}
            </p>
            <p>
              <b>Time:</b> {event.time}
            </p>
            <p>
              <b>Location:</b> {event.location}
            </p>
            <button className="edit-btn" onClick={() => handleSelect(event)}>
              ✏️ Edit
            </button>
          </div>
        ))}
      </div>

      {selectedEvent && (
        <form className="update-form" onSubmit={handleUpdate}>
          <h2>Edit Event</h2>

          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Title"
            required
          />
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            required
          />
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            placeholder="Time"
            required
          />
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
            required
          />

          <button type="submit" className="save-btn">
            Save Changes
          </button>
          <button
            type="button"
            className="cancel-btn"
            onClick={() => setSelectedEvent(null)}
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
}
