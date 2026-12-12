
import { useState, useEffect } from "react";
import {
  Users,
  UserCheck,
  CalendarCheck,
  TrendingUp
} from "lucide-react";

import API from "../services/api";
import StatCard from "../components/common/StatCard";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const today = new Date();
        const date = [
          today.getFullYear(),
          String(today.getMonth() + 1).padStart(2, "0"),
          String(today.getDate()).padStart(2, "0")
        ].join("-");

        const [studentResponse, attendanceResponse] = await Promise.all([
          API.get("/students"),
          API.get(`/attendance?date=${date}`)
        ]);

        setStudents(studentResponse.data.students || []);
        setAttendance(attendanceResponse.data.records || []);
      } catch (error) {
        console.error("Dashboard Error:", error);
      }
    };

    fetchDashboardData();
  }, []);

  const totalStudents = students.length;

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const presentToday = attendance.filter(
    (record) => record.status === "Present"
  ).length;

  const absentToday = attendance.filter(
    (record) => record.status === "Absent"
  ).length;

  const totalAttendance = presentToday + absentToday;

  const attendanceRate = totalAttendance
    ? Math.round((presentToday / totalAttendance) * 100)
    : 0;

  return (
    <div className="dashboard">
      <div className="dashboard-welcome">
        <h1>Welcome back, Admin!</h1>
        <p>Here's what's happening in your institution today.</p>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Students"
          value={totalStudents}
          icon={Users}
          color="#6558E8"
        />

        <StatCard
          title="Active Students"
          value={activeStudents}
          icon={UserCheck}
          color="#249B86"
        />

        <StatCard
          title="Present Today"
          value={presentToday}
          icon={CalendarCheck}
          color="#E49B42"
        />

        <StatCard
          title="Attendance Rate"
          value={`${attendanceRate}%`}
          icon={TrendingUp}
          color="#D66B9D"
        />
      </div>

      <div className="dashboard-middle">
        <div className="attendance-card">
          <h3>Attendance Overview</h3>

          <div className="attendance-content">
            <div
              className="attendance-circle"
              style={{
                background: `conic-gradient(#6558E8 ${attendanceRate}%, #E9A4BD ${attendanceRate}% 100%)`
              }}
            >
              <div>
                <h2>{attendanceRate}%</h2>
                <p>Present</p>
              </div>
            </div>

            <div className="attendance-legend">
              <p>
                <span className="present-dot"></span>
                Present: {presentToday}
              </p>
              <p>
                <span className="absent-dot"></span>
                Absent: {absentToday}
              </p>
            </div>
          </div>
        </div>

        <div className="quick-info-card">
          <h3>Quick Overview</h3>

          <div className="quick-info-item">
            <span>Total Students</span>
            <strong>{totalStudents}</strong>
          </div>

          <div className="quick-info-item">
            <span>Active Students</span>
            <strong>{activeStudents}</strong>
          </div>

          <div className="quick-info-item">
            <span>Absent Today</span>
            <strong>{absentToday}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
