// Header: top navigation bar. Shows app title and login/logout button.
// Displays the logged-in user's name when authenticated.

import { Link, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext.jsx";

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login"); // redirect to login page after logout
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <header className="app-header">
      {/* App title — clicking it returns to home */}
      <Link to="/" className="app-title">
        <h1>WA1 Exam Project</h1>
      </Link>

      {/* Right side: login status */}
      <nav>
        {user ? (
          // Logged in: show username and logout button
          <>
            <span>Welcome, {user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          // Logged out: show login link
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
}

export default Header;