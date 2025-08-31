import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/signin.css";

export default function Signin() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Handle input change
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Handle submit
const handleSubmit = async (e) => {
  e.preventDefault();

  if (form.email === "" || form.password === "") {
    alert("Form is blank");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/signin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      setMessage("✅ Sign-In Done!");
      localStorage.setItem("token", data.token); // Save JWT

      // ✅ Redirect based on role
      if (data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/student");
      }
    } else {
      setMessage(`❌ ${data.message || "Sign-In failed"}`);
    }
  } catch (err) {
    console.error(err);
    setMessage("⚠️ Server error, please try again.");
  }
};


  return (
    <div>
      <form className="signin-form" onSubmit={handleSubmit}>
        <h2 className="signin-title">Sign-In</h2>

        <input
          name="email"
          type="email"
          onChange={handleChange}
          placeholder="Email"
          value={form.email}
        />
        <br />

        <input
          name="password"
          type="password"
          onChange={handleChange}
          placeholder="Password"
          value={form.password}
        />
        <br />

        <button className="signin-btn" type="submit">
          Sign-In
        </button>
        <br />

        {message && <p>{message}</p>}

        <p className="login-link">
          Don’t have an account? <a href="/register">Create Account</a>
        </p>
      </form>
    </div>
  );
}
