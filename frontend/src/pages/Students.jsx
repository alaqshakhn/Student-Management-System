import API from "../services/api";
import { useState, useEffect } from "react";
import "./Students.css";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [addStudentMessage, setAddStudentMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showEditForm, setShowEditForm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [temporaryPassword, setTemporaryPassword] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await API.get("/students");
        setStudents(response.data.students);
      } catch (error) {
        setError("Failed to load students. Please try again.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  function handleEditClick(student) {
    setSelectedStudent(student);
    setShowEditForm(true);
    setMessage("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const studentData = Object.fromEntries(formData.entries());

    try {
      setAddStudentMessage("Saving student...");

      const addResponse = await API.post("/students", studentData);

      const response = await API.get("/students");
      setStudents(response.data.students);

      setAddStudentMessage("Student added successfully!");
      setTemporaryPassword(addResponse.data.temporaryPassword || "");

      setShowForm(false);
    } catch (error) {
      console.error("Error adding student:", error);
      setAddStudentMessage(
        error.response?.data?.message || "Failed to add student.",
      );
      setTemporaryPassword("");
    }
  }

  async function handleUpdateSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const updatedData = Object.fromEntries(formData.entries());

    try {
      setMessage("Updating student...");

      await API.put(`/students/${selectedStudent._id}`, updatedData);

      const response = await API.get("/students");
      setStudents(response.data.students);

      setShowEditForm(false);
      setSelectedStudent(null);
      setMessage("");
    } catch (error) {
      console.error("Error updating student:", error);
      setMessage(error.response?.data?.message || "Failed to update student.");
    }
  }

  async function handleDelete(studentId) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/students/${studentId}`);

      setStudents((prevStudents) =>
        prevStudents.filter((student) => student._id !== studentId),
      );
    } catch (error) {
      console.error("Error deleting student:", error);
      alert(error.response?.data?.message || "Failed to delete student.");
    }
  }

  const filteredStudents = students.filter((student) => {
    const search = searchTerm.toLowerCase();

    return (
      student.fullName.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );
  });

  return (
    <div className="students-page">
      <div className="students-header">
        <div>
          <h1>Student Management</h1>
          <p>Manage and monitor all registered students.</p>
        </div>

        <button
          className="add-student-btn"
          onClick={() => {
            setShowForm(true);
            setAddStudentMessage("");
            setTemporaryPassword("");
          }}
        >
          + Add New Student
        </button>
      </div>

      {addStudentMessage && (
        <div className="form-message">
          <p>{addStudentMessage}</p>

          {temporaryPassword && (
            <div className="password-box">
              <span>Temporary Password: {temporaryPassword}</span>

              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(temporaryPassword);
                    alert("Temporary password copied successfully!");
                  } catch (error) {
                    console.error("Copy failed:", error);
                    alert("Unable to copy password. Please copy it manually.");
                  }
                }}
              >
                Copy Password
              </button>
            </div>
          )}
        </div>
      )}

      <div className="students-table-card">
        <div className="students-table-top">
          <h2>All Students</h2>

          <input
            type="text"
            placeholder="Search students..."
            className="student-search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <table className="students-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Year</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6">Loading students...</td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="6">{error}</td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-students">
                  No students found. Add your first student.
                </td>
              </tr>
            ) : filteredStudents.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-students">
                  No matching students found.
                </td>
              </tr>
            ) : (
              filteredStudents.map((student) => (
                <tr key={student._id}>
                  <td>{student.fullName}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>{student.academicYear}</td>
                  <td>
                    <span
                      className={`student-status ${student.status.toLowerCase()}`}
                    >
                      {student.status}
                    </span>
                  </td>
                  <td>
                    <div className="student-action-buttons">
                      <button
                        className="view-student-btn"
                        onClick={() => handleEditClick(student)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-student-btn"
                        onClick={() => handleDelete(student._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="student-modal-overlay">
          <div className="student-modal">
            <div className="student-modal-header">
              <div>
                <h2>Add New Student</h2>
                <p>Enter the student's information below.</p>
              </div>

              <button
                className="close-modal"
                onClick={() => setShowForm(false)}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="student-form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter 10 digit phone number"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    minLength="10"
                    inputMode="numeric"
                    title="Phone number must contain exactly 10 digits"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Enrollment Number</label>
                  <input
                    type="text"
                    name="enrollmentNumber"
                    placeholder="Enter enrollment number"
                    pattern="[A-Za-z0-9/-]{4,20}"
                    minLength="4"
                    maxLength="12"
                    title="Enrollment number must be 4-20 characters"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Course</label>
                  <select name="course" required defaultValue="">
                    <option value="" disabled>
                      Select course
                    </option>
                    <option value="BSc CS">BSc Computer Science</option>
                    <option value="BCA">BCA</option>
                    <option value="BBA">BBA</option>
                    <option value="BTech">BTech</option>
                    <option value="BPharma">BPharma</option>
                    <option value="BA">BA</option>
                    <option value="BCom">BCom</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Academic Year</label>
                  <select name="academicYear" required defaultValue="">
                    <option value="" disabled>
                      Select year
                    </option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                  </select>
                </div>
              </div>

              <div className="student-form-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="save-student-btn">
                  Save Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditForm && selectedStudent && (
        <div className="student-modal-overlay">
          <div className="student-modal">
            <div className="student-modal-header">
              <div>
                <h2>Edit Student</h2>
                <p>Update the student's information below.</p>
              </div>

              <button
                className="close-modal"
                onClick={() => {
                  setShowEditForm(false);
                  setSelectedStudent(null);
                }}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit}>
              <div className="student-form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    defaultValue={selectedStudent.fullName}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    defaultValue={selectedStudent.email}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    defaultValue={selectedStudent.phone}
                    pattern="[0-9]{10}"
                    maxLength="10"
                    minLength="10"
                    inputMode="numeric"
                    title="Phone number must contain exactly 10 digits"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Enrollment Number</label>
                  <input
                    type="text"
                    name="enrollmentNumber"
                    defaultValue={selectedStudent.enrollmentNumber}
                    pattern="[A-Za-z0-9/-]{4,20}"
                    minLength="4"
                    maxLength="12"
                    title="Enrollment number must be 4-20 characters"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Course</label>
                  <select
                    name="course"
                    defaultValue={selectedStudent.course}
                    required
                  >
                    <option value="BSc CS">BSc Computer Science</option>
                    <option value="BCA">BCA</option>
                    <option value="BBA">BBA</option>
                    <option value="BTech">BTech</option>
                    <option value="BPharma">BPharma</option>
                    <option value="BA">BA</option>
                    <option value="BCom">BCom</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Academic Year</label>
                  <select
                    name="academicYear"
                    defaultValue={selectedStudent.academicYear}
                    required
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                  </select>
                </div>
              </div>

              {message && <p className="form-message">{message}</p>}

              <div className="student-form-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setShowEditForm(false);
                    setSelectedStudent(null);
                    setMessage("");
                  }}
                >
                  Cancel
                </button>

                <button type="submit" className="save-student-btn">
                  Update Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Students;
