// LoginForm: form for logging in with email and password.
// Performs client-side validation before sending the request.

import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext.jsx";

function LoginForm() {
  // Controlled form state — each input is bound to a state variable.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // errorMessage: displayed to the user when login or validation fails.
  const [errorMessage, setErrorMessage] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate(); // for redirecting after successful login

  // Form submit handler.
  const handleSubmit = async (event) => {
    event.preventDefault(); // prevent the browser's default form submission (page reload)
    setErrorMessage(""); // clear previous error

    // Client-side validation (exam requirement: "Essential data validation in React").
    if (!email || !password) {
      setErrorMessage("Email and password are required.");
      return;
    }
    // Basic email format check.
    if (!email.includes("@") || !email.includes(".")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    // Call the login function from AuthContext.
    try {
      await login({ email, password });
      navigate("/"); // redirect to home page after successful login
    } catch (err) {
      // Server returned an error (e.g., "Incorrect email or password.").
      setErrorMessage(err.message);
    }
  };

  return (
    <div className="login-form">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {errorMessage && <p className="error">{errorMessage}</p>}

        <button type="submit">Log In</button>
      </form>
    </div>
  );
}

export default LoginForm;