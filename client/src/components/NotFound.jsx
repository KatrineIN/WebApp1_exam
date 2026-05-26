// NotFound: 404 page shown when no other route matches.

import { Link } from "react-router";

function NotFound() {
  return (
    <div className="not-found">
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Go to home</Link>
    </div>
  );
}

export default NotFound;