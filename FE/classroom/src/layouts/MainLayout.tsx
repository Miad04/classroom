import { Outlet } from "react-router-dom";
import { useState } from "react";

import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="layout">
      {/* Fixed header */}
      <Header onToggleSidebar={toggleSidebar} />

      <div className="layout-body">
        {/* Sidebar — always visible on desktop via CSS, drawer on mobile */}
        <Sidebar className={sidebarOpen ? "open" : ""} onLinkClick={closeSidebar} />

        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={closeSidebar}
          />
        )}

        {/* Main content — offset via .content CSS class (margin-left: sidebar-width) */}
        <main className="content">
          <Outlet />
        </main>
      </div>

      {/* Fixed footer */}
      <Footer />
    </div>
  );
}

export default MainLayout;
