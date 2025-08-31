import { useState} from "react";
import { useNavigate } from "react-router-dom";
import "../css/register.css";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    dob: "",
    gender: "",
    role: "student",
  });

  const [message, setMessage] = useState("");
   const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Registered successfully! You can now login.");
        navigate('/signin');
      } else {
        setMessage(`❌ ${data.msg || "Registration failed"}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("⚠️ Server error, please try again.");
    }
  };

  return (
    <div>
      
      <form className="register-form" onSubmit={handleSubmit}>
        <h2 className="register-title">Register</h2>

        <input
          name="name"
          onChange={handleChange}
          placeholder="Name"
          required
        />
        <br />
        <input
          name="email"
          type="email"
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <br />
        <input
          name="password"
          type="password"
          onChange={handleChange}
          placeholder="Password"
          required
        />
        <br />
        <input name="dob" type="date" onChange={handleChange} required />
        <br />

        <select
          className="dropdown"
          name="gender"
          onChange={handleChange}
          required
        >
          <option value="">-- Select Gender --</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <br />

        <select
          className="dropdown"
          name="role"
          onChange={handleChange}
          required
        >
          <option value="">-- Select Role --</option>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
        <br />

        <button className="register-btn" type="submit">
          Register
        </button>
        <br />

        {message && <p className="register-message">{message}</p>}

        <p className="login-link">
          Already have an account? <a href="/signin">Sign In</a>
        </p>
      </form>
    </div>
  );
}
