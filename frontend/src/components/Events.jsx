import { useEffect, useState } from "react";
import API from "../api"; // axios instance
import "../css/events.css"; // custom CSS

 export default function Events() {
  const [events, setEvents] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch all events when page loads
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await API.get("/allevent"); // backend: getEvents
        setEvents(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchEvents();
  }, []);

  // Register for event
const handleRegister = async (id) => {
  try {
    const token = localStorage.getItem("token"); // get token from storage
    const res = await API.post(
      `/studentRegister/${id}`,
      {}, // body can be empty
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    setMessage(res.data.msg);
  } catch (err) {
    setMessage(err.response?.data?.msg || "Error registering for event");
  }
};

  return (
    <div className="events-container">
      <h2 className="events-title">Available Events</h2>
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

      

      <div className="events-grid">
        {events.map((event) => (
          <div key={event._id} className="event-card">
            <h3 className="event-name">{event.title}</h3>
            <p className="event-desc">{event.description}</p>
            <p className="event-date">📅 {new Date(event.date).toDateString()}</p>
            <p className="event-participants">
              👥 {event.participants?.length || 0} registered
            </p>
            <button
              className="event-btn"
              onClick={() => handleRegister(event._id)}
            >
              Register
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
