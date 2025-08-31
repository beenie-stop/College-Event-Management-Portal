import React, { useEffect, useState } from "react";
import "../css/registeredStudents.css";

export default function RegisteredStudents() {
  const [events, setEvents] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch all events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("http://localhost:5000/allevent", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchEvents();
  }, []);

  // Fetch registered students for selected event
  const fetchStudents = async (eventId) => {
    try {
      const res = await fetch(
        `http://localhost:5000/registeredStudents/${eventId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      const data = await res.json();

      if (data.registeredStudents && data.registeredStudents.length > 0) {
        setStudents(data.registeredStudents);
        setMessage("");
      } else {
        setStudents([]);
        setMessage("No students have registered yet.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="students-container">
      <h1 className="students-title">Registered Students</h1>

      {/* Dropdown to select event */}
      <select
        onChange={(e) => {
          setSelectedEvent(e.target.value);
          fetchStudents(e.target.value);
        }}
        value={selectedEvent || ""}
      >
        <option value="" disabled>
          Select an Event
        </option>
        {events.map((event) => (
          <option key={event._id} value={event._id}>
            {event.title}
          </option>
        ))}
      </select>
                     {selectedEvent && (
  <p className="event-participants">
    👥 {students.length} Registered
  </p>
)}

      {/* Students List */}
      <div className="students-list">
        {students.length > 0 ? (
          <ul>
            {students.map((student) => (
              <li key={student._id} className="student-card">
                <p><b>Name:</b> {student.name}</p>
                <p><b>Email:</b> {student.email}</p>
              </li>
            ))}
          </ul>
        ) : (
          message && <p className="message">{message}</p>
        )}
      </div>
    </div>
  );
}
