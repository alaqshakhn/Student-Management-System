import { useState, useEffect } from "react";

import Sidebar from "../components/common/Sidebar";
import Navbar from "../components/common/Navbar";
import AdminDashboard from "../pages/AdminDashboard";
import Students from "../pages/Students";
import Attendance from "../pages/Attendance";
import AdminProfile from "../pages/AdminProfile";
import Settings from "../pages/Settings";

import "./AdminLayout.css";

function AdminLayout() {
  const [activePage, setActivePage] = useState(
    localStorage.getItem("activePage") || "Dashboard",
  );

  useEffect(() => {
    localStorage.setItem("activePage", activePage);
  }, [activePage]);

  return (
    <div className="admin-layout">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <div className="admin-main">
        <Navbar />

        <main className="admin-content">
          {activePage === "Dashboard" ? (
            <AdminDashboard />
          ) : activePage === "Students" ? (
            <Students />
          ) : activePage === "Attendance" ? (
            <Attendance />
          ) : activePage === "Profile" ? (
            <AdminProfile />
          ) : activePage === "Settings" ? (
           <Settings />
          ): (
            <h1>{activePage} Page Coming Soon</h1>
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
