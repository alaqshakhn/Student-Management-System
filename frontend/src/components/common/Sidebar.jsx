import {
  LayoutDashboard,
  Users,
  GraduationCap,
  CalendarCheck,
  UserRound,
  Settings,
  LogOut
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import "./Sidebar.css";

function Sidebar({ activePage, onNavigate }) {
  const { logout } = useAuth();

const handleLogout = () => {
  const confirmed = window.confirm("Are you sure you want to log out?");

  if (confirmed) {
    logout();
  }
};

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Students", icon: Users },
    { name: "Attendance", icon: CalendarCheck },
    { name: "Profile", icon: UserRound },
    { name: "Settings", icon: Settings }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <GraduationCap size={30} />
        <h2>StudentMS</h2>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => onNavigate(item.name)}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
       <button className="menu-item" onClick={handleLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;