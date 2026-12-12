import { useState, useEffect } from "react";
import API from "../services/api";
import "./Attendance.css";

function Attendance() {
  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attendance, setAttendance] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    async function fetchStudents() {
      try {
        const response = await API.get("/students");
        setStudents(response.data.students);
      } catch (error) {
        console.error("Error fetching students:", error);
        setError("Failed to load students.");
      } finally {
        setLoading(false);
      }
    }

    fetchStudents();
  }, []);

  useEffect(() => {
    async function fetchAttendance() {
      try {
        const response = await API.get(`/attendance?date=${attendanceDate}`);

        const attendanceData = {};

        response.data.records.forEach((record) => {
          attendanceData[record.student._id] = record.status;
        });

        setAttendance(attendanceData);
      } catch (error) {
        console.error("Error fetching attendance:", error);
      }
    }

    fetchAttendance();
  }, [attendanceDate]);

  function handleAttendanceChange(studentId, status) {
    setAttendance((prevAttendance) => ({
      ...prevAttendance,
      [studentId]: status,
    }));
  }

  async function handleSaveAttendance() {
    const records = Object.entries(attendance)
      .filter(([studentId, status]) => status !== "Not Marked")
      .map(([studentId, status]) => ({
        studentId,
        status,
      }));

    if (records.length === 0) {
      setSaveMessage("Please mark attendance first.");
      return;
    }

    try {
      setSaving(true);
      setSaveMessage("");

      await API.post("/attendance", {
        date: attendanceDate,
        records,
      });

      setSaveMessage("Attendance saved successfully!");
    } catch (error) {
      console.error("Error saving attendance:", error);
      setSaveMessage("Failed to save attendance.");
    } finally {
      setSaving(false);
    }
  }

  
return (
  <div className="attendance-page">
    <div className="attendance-header">
      <div>
        <h2>Attendance Management</h2>
        <p>Track and manage student attendance.</p>
      </div>

      <input
        type="date"
        value={attendanceDate}
        onChange={(e) => setAttendanceDate(e.target.value)}
      />
    </div>

    <div className="attendance-stats">
      <div className="attendance-card">
        <h3>Total Students</h3>
        <h2>{students.length}</h2>
      </div>

      <div className="attendance-card">
        <h3>Present</h3>
        <h2>
          {Object.values(attendance).filter(
            (status) => status === "Present"
          ).length}
        </h2>
      </div>

      <div className="attendance-card">
        <h3>Absent</h3>
        <h2>
          {Object.values(attendance).filter(
            (status) => status === "Absent"
          ).length}
        </h2>
      </div>
    </div>

    <div className="attendance-table-card">
      <div className="attendance-table-header">
        <div>
          <h3>Student Attendance</h3>
          <p>Select attendance status for each student.</p>
        </div>

        <button
          className="save-attendance-btn"
          onClick={handleSaveAttendance}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save Attendance"}
        </button>
      </div>

      {saveMessage && (
        <p className="attendance-save-message">{saveMessage}</p>
      )}

      {loading ? (
        <p>Loading students...</p>
      ) : error ? (
        <p>{error}</p>
      ) : students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Enrollment Number</th>
              <th>Course</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.fullName}</td>
                <td>{student.enrollmentNumber}</td>
                <td>{student.course}</td>
                <td>
                  <select
                    className="attendance-status-select"
                    value={attendance[student._id] || "Not Marked"}
                    onChange={(e) =>
                      handleAttendanceChange(student._id, e.target.value)
                    }
                  >
                    <option value="Not Marked">Not Marked</option>
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  </div>
);

}

export default Attendance;
