import { useState } from "react";
import "../App.css";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.detail || "Login failed");
        return;
      }

      const userData = {
        full_name: data.full_name,
        email: email,
      };

      // Login ko browser me remember rakho
      localStorage.setItem(
        "mediassist_user",
        JSON.stringify(userData)
      );

      onLogin(userData);

    } catch (error) {
      alert("Unable to connect to server.");
    }
  };

  return (
    <div className="login-page">

      <div className="login-left">

        <div className="brand">
          🩺 MediAssist AI
        </div>

        <h1>
          Smarter Healthcare,
          <br />
          Better Decisions.
        </h1>

        <p>
          Get general healthcare guidance, find the right
          medical department and manage appointments easily.
        </p>

        <div className="feature-list">
          <div>✓ AI-assisted health guidance</div>
          <div>✓ Doctor department recommendations</div>
          <div>✓ Easy appointment booking</div>
        </div>

      </div>

      <div className="login-right">

        <div className="login-card">

          <div className="login-icon">
            🩺
          </div>

          <h2>
            Welcome Back
          </h2>

          <p className="login-subtitle">
            Login to your MediAssist account
          </p>

          <form onSubmit={handleLogin}>

            <label>
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

            <button
              type="submit"
              className="login-button"
            >
              Login
            </button>

          </form>

          <p className="login-footer">
            MediAssist AI • Healthcare Assistance Platform
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;