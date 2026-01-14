import { useState } from "react";
import API from "../../api/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      setSuccess("Registered successfully. Wait for admin approval.");
      setError("");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div>
      <h2>Register</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />
        <input name="rollNumber" placeholder="Roll Number" onChange={handleChange} />
        <input name="department" placeholder="Department" onChange={handleChange} />
        <input name="semester" placeholder="Semester" onChange={handleChange} />
        <input name="contactNumber" placeholder="Contact Number" onChange={handleChange} />
        <input name="address" placeholder="Address" onChange={handleChange} />
        <button>Register</button>
      </form>
    </div>
  );
}
