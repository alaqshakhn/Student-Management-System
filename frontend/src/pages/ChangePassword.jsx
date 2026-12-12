
import { useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function ChangePassword() {
  const { user, logout } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setMessage("");

      await API.put("/auth/change-password", {
        currentPassword,
        newPassword,
      });

      const updatedUser = {
        ...user,
        mustChangePassword: false,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setSuccess(true);
      setMessage("Password changed successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Password change failed"
      );
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {success ? (
          <>
            <h1>Password Changed!</h1>
            <p>{message}</p>
            <p>Please log in again using your new password.</p>
            <button type="button" onClick={logout}>
              Go to Login
            </button>
          </>
        ) : (
          <>
            <h1>Change Password</h1>
            <p>Please replace your temporary password.</p>

            <form onSubmit={handleSubmit}>
              <div className="login-form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                />
              </div>

              <div className="login-form-group">
                <label>New Password</label>
                <input
                  type="password"
                  minLength="8"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>

              {error && <p className="login-error">{error}</p>}

              <button type="submit">Change Password</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default ChangePassword;
