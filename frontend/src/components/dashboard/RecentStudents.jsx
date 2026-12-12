
import "./RecentStudents.css";

function RecentStudents() {

  const students = [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      course: "BSc Computer Science",
      status: "Active"
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya@gmail.com",
      course: "BCA",
      status: "Active"
    },
    {
      id: 3,
      name: "Aman Khan",
      email: "aman@gmail.com",
      course: "BSc Computer Science",
      status: "Pending"
    },
    {
      id: 4,
      name: "Sneha Patel",
      email: "sneha@gmail.com",
      course: "BBA",
      status: "Active"
    }
  ];

  return (
    <div className="recent-students">

      <div className="section-heading">
        <h3>Recent Students</h3>
        <button>View All</button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Course</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>
                  <div className="student-info">
                    <div className="student-avatar">
                      {student.name.charAt(0)}
                    </div>

                    <div>
                      <h4>{student.name}</h4>
                      <p>{student.email}</p>
                    </div>
                  </div>
                </td>

                <td>{student.course}</td>

                <td>
                  <span
                    className={`student-status ${
                      student.status.toLowerCase()
                    }`}
                  >
                    {student.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default RecentStudents;
