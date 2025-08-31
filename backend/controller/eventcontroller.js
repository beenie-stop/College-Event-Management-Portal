import Event from "../models/eventschema.js";


export const createEvent = async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Access Denied" });
  const event = new Event(req.body);
  await event.save();
  res.json(event);
};


export const getEvents = async (req, res) => {
  const events = await Event.find().populate("participants", "name email");
  res.json(events);
};


export const registerEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ msg: "Event not found" });
    }

   
    const alreadyRegistered = event.participants.some(
      (p) => p.toString() === req.user.id
    );

    if (alreadyRegistered) {
      return res.status(400).json({ msg: "You are already registered for this event" });
    }

    
    event.participants.push(req.user.id);
    await event.save();

    res.json({ msg: "Registered successfully", event });
  } catch (err) {
    console.error("Error registering for event:", err.message);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};



export const deleteEvent = async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Access Denied" });
  await Event.findByIdAndDelete(req.params.id);
  res.json({ msg: "Event deleted" });
};


export const updateEvent = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Access Denied" });
  }

  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,        
      req.body,             
      { new: true, runValidators: true } 
    );

    if (!event) return res.status(404).json({ msg: "Event not found" });

    res.json(event);
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

// Admin: View registered students of an event
export const getRegisteredStudents = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Access Denied" });
  }

  try {
    const event = await Event.findById(req.params.id).populate("participants", "name email");
    if (!event) return res.status(404).json({ msg: "Event not found" });

    res.json({
      eventTitle: event.title,
      registeredStudents: event.participants,
    });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};


export const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ participants: req.user.id });

    res.json({
      student: req.user.id,
      registeredEvents: events,
    });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

