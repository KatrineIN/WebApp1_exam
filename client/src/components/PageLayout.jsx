// PageLayout: shared layout wrapper. Renders the header and the active route's content.
// Used as a parent route so all pages share the same structure.

import { Outlet } from "react-router";
import Header from "./Header.jsx";

function PageLayout() {
  return (
    <div className="page-layout">
      <Header />
      <main>
        {/* Outlet is where the matched child route's component is rendered */}
        <Outlet />
      </main>
    </div>
  );
}

export default PageLayout;