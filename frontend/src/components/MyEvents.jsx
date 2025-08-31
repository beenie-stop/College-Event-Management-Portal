import React, { useEffect, useState } from "react";
import "../css/myEvents.css";

export default function MyEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchMyEvents = async () => {
      try {
        const res = await fetch("http://localhost:5000/getMyEvents", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await res.json();

        if (res.ok) {
          if (data.registeredEvents && data.registeredEvents.length > 0) {
            setEvents(data.registeredEvents);
          } else {
            setMessage("You haven't registered for any events yet.");
          }
        } else {
          setMessage(data.msg || "Failed to fetch registered events.");
        }
      } catch (err) {
        console.error("Error fetching events:", err);
        setMessage("Something went wrong while fetching your events.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyEvents();
  }, []);

  return (
    <div className="my-events-container">
      <h1 className="my-events-title">My Registered Events</h1>

      {loading ? (
        <p>Loading...</p>
      ) : events.length > 0 ? (
        <div className="my-events-list">
          {events.map((event) => (
            <div key={event._id} className="event-card">
              <h2>{event.title}</h2>
              <p>{event.description}</p>
              <p>
                <b>Date:</b>{" "}
                {event.date
                  ? new Date(event.date).toLocaleDateString()
                  : "No date provided"}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="message">{message}</p>
      )}
    </div>
  );
}
