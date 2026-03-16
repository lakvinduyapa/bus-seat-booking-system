import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { setAdminToken } from "../services/auth";

function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    try {
      const res = await API.post("/admin-auth/login", {
        username,
        password,
      });

      setAdminToken(res.data.token);
      navigate("/admin");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="auth-title">Admin Login</h1>
        <p className="auth-subtitle">
          Sign in to manage routes, schedules, reservations and bookings.
        </p>

        <form className="form-grid" onSubmit={handleLogin}>
          <div>
            <label className="label">Username</label>
            <input
              className="input"
              type="text"
              placeholder="Enter admin username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Password</label>
            <input
              className="input"
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="btn btn-primary btn-block" type="submit">
            Login
          </button>
        </form>

        <div style={{ marginTop: "18px" }}>
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default AdminLoginPage;