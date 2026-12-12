
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Bell, LockKeyhole, Info, LogOut } from "lucide-react";
import "./Settings.css";

function Settings() {
  const { user, logout } = useAuth();
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="settings-page">
      <div className="settings-heading">
        <h2>Settings</h2>
        <p>Manage your application preferences.</p>
      </div>

      <div className="settings-card">
        <div className="settings-title">
          <Bell size={21} />
          <h3>Notification Preferences</h3>
        </div>

        <div className="settings-option">
          <div>
            <h4>Enable Notifications</h4>
            <p>Receive application notifications.</p>
          </div>

          <label className="settings-switch">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
            <span className="settings-slider"></span>
          </label>
        </div>
      </div>

      <div className="settings-card">
        <div className="settings-title">
          <LockKeyhole size={21} />
          <h3>Account Security</h3>
        </div>

        <div className="settings-option">
          <div>
            <h4>Change Password</h4>
            <p>Keep your administrator account secure.</p>
          </div>

          <button
            className="settings-button"
            onClick={() => alert("Password change is available through your login password feature.")}
          >
            Change Password
          </button>
        </div>
      </div>

      <div className="settings-card">
        <div className="settings-title">
          <Info size={21} />
          <h3>About Application</h3>
        </div>

        <div className="settings-info">
          <p><strong>Application:</strong> Student Management System</p>
          <p><strong>Version:</strong> 1.0.0</p>
          <p><strong>Logged in as:</strong> {user?.fullName}</p>
          <p><strong>Role:</strong> Administrator</p>
        </div>
      </div>

      <div className="settings-card">
        <div className="settings-title">
          <LogOut size={21} />
          <h3>Account</h3>
        </div>

        <div className="settings-option">
          <div>
            <h4>Logout</h4>
            <p>Sign out from your administrator account.</p>
          </div>

          <button className="settings-logout" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
