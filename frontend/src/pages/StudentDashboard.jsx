import { useEffect, useState } from "react";
import {
  GraduationCap,
  UserRound,
  CalendarCheck,
  LogOut,
  Bell,
  Search,
  LayoutDashboard,
} from "lucide-react";
import API from "../services/api";
import "./StudentDashboard.css";
import { useAuth } from "../context/AuthContext";

function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const { logout } = useAuth();
  const [activePage, setActivePage] = useState("details");


  const handleLogout = () => {
  const confirmed = window.confirm("Are you sure you want to log out?");

  if (confirmed) {
    logout();
  }
};

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        const profileResponse = await API.get("/student-portal/me");
        const attendanceResponse = await API.get(
          "/student-portal/my-attendance",
        );

        setStudent(profileResponse.data);
        setAttendance(attendanceResponse.data);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load student data",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStudentData();
  }, []);

  const presentDays = attendance.filter(
    (record) => record.status === "Present",
  ).length;

  const absentDays = attendance.filter(
    (record) => record.status === "Absent",
  ).length;

  const attendancePercentage =
    attendance.length > 0
      ? Math.round((presentDays / attendance.length) * 100)
      : 0;

  const filteredAttendance = attendance.filter((record) =>
    `${record.date} ${record.status}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  if (loading) {
    return <div className="student-loading">Loading your dashboard...</div>;
  }

  if (error) {
    return <div className="student-error">{error}</div>;
  }

  return (
    <div className="student-app">
      <aside className="student-sidebar">
        <div className="student-brand">
          <GraduationCap size={27} />
          <span>StudentMS</span>
        </div>

        <div className="student-nav">
          <button
            className={`student-nav-link ${activePage === "details" ? "active" : ""}`}
            onClick={() => setActivePage("details")}
          >
            <UserRound size={20} />
            <span>My Details</span>
          </button>

          <button
            className={`student-nav-link ${activePage === "attendance" ? "active" : ""}`}
            onClick={() => setActivePage("attendance")}
          >
            <CalendarCheck size={20} />
            <span>Attendance</span>
          </button>
        </div>

<button className="student-logout" onClick={handleLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </aside>

      <main className="student-main">
        <header className="student-navbar">
          <div className="student-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search attendance..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="student-navbar-user">
            <Bell size={21} />
            <div className="student-avatar">
              {student?.fullName?.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{student?.fullName}</strong>
              <span>Student</span>
            </div>
          </div>
        </header>

        
<div className="student-content">
  {activePage === "details" && (
    <>
      <div className="student-welcome">
        <h1>Welcome back, {student?.fullName}!</h1>
        <p>Here is your academic information.</p>
      </div>

      <section className="student-stats">
        <div className="student-stat-card">
          <div className="student-stat-icon purple">
            <CalendarCheck size={23} />
          </div>
          <p>Total Attendance Days</p>
          <h2>{attendance.length}</h2>
        </div>

        <div className="student-stat-card">
          <div className="student-stat-icon green">
            <CalendarCheck size={23} />
          </div>
          <p>Present Days</p>
          <h2>{presentDays}</h2>
        </div>

        <div className="student-stat-card">
          <div className="student-stat-icon orange">
            <CalendarCheck size={23} />
          </div>
          <p>Absent Days</p>
          <h2>{absentDays}</h2>
        </div>

        <div className="student-stat-card">
          <div className="student-stat-icon pink">
            <LayoutDashboard size={23} />
          </div>
          <p>Attendance Rate</p>
          <h2>{attendancePercentage}%</h2>
        </div>
      </section>

      <section className="student-details-card">
        <div className="student-section-heading">
          <UserRound size={21} />
          <h2>My Student Details</h2>
        </div>

        <div className="student-details-grid">
          <div>
            <span>Full Name</span>
            <strong>{student?.fullName}</strong>
          </div>

          <div>
            <span>Email Address</span>
            <strong>{student?.email}</strong>
          </div>

          <div>
            <span>Phone Number</span>
            <strong>{student?.phone || "Not available"}</strong>
          </div>

          <div>
            <span>Enrollment Number</span>
            <strong>{student?.enrollmentNumber}</strong>
          </div>

          <div>
            <span>Course</span>
            <strong>{student?.course}</strong>
          </div>

          <div>
            <span>Academic Year</span>
            <strong>{student?.academicYear}</strong>
          </div>
        </div>
      </section>
    </>
  )}

  {activePage === "attendance" && (
    <>
      <div className="student-welcome">
        <h1>My Attendance</h1>
        <p>View your complete attendance records.</p>
      </div>

      <section className="student-attendance-card">
        <div className="student-attendance-heading">
          <div className="student-section-heading">
            <CalendarCheck size={21} />
            <h2>Attendance Records</h2>
          </div>

          <span>{attendance.length} Records</span>
        </div>

        {filteredAttendance.length === 0 ? (
          <p className="student-empty">
            {attendance.length === 0
              ? "No attendance records available."
              : "No matching attendance records found."}
          </p>
        ) : (
          <div className="student-table-wrapper">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredAttendance.map((record) => (
                  <tr key={record._id}>
                    <td>{record.date}</td>
                    <td>
                      <span
                        className={`student-attendance-status ${record.status.toLowerCase()}`}
                      >
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )}
</div>


      </main>
    </div>
  );
}

export default StudentDashboard;
