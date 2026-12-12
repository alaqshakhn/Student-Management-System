import { useAuth } from "../context/AuthContext";
import "./AdminProfile.css";

function AdminProfile() {
  const { user } = useAuth();

  return (
    <div className="admin-profile">
      <h2>My Profile</h2>
      <p>Manage your administrator account details.</p>

      <div className="profile-card">
        <div className="profile-avatar">
          {user?.fullName?.charAt(0).toUpperCase()}
        </div>

        <h3>{user?.fullName}</h3>
        <span>Administrator</span>

        <div className="profile-details">
          <div>
            <label>Full Name</label>
            <p>{user?.fullName}</p>
          </div>

          <div>
            <label>Email Address</label>
            <p>{user?.email}</p>
          </div>

          <div>
            <label>Role</label>
            <p>Administrator</p>
          </div>

          <div>
            <label>Account Status</label>
            <p>Active</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProfile;