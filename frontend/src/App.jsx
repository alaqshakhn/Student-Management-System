import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import AdminLayout from "./layouts/AdminLayout";
import StudentDashboard from "./pages/StudentDashboard";
import ChangePassword from "./pages/ChangePassword";

function App() {
  const { user } = useAuth();

  if (!user) {
    return <Login />;
  }

  if (user.mustChangePassword) {
    return <ChangePassword />;
  }

  if (user.role === "admin") {
    return <AdminLayout />;
  }

  if (user.role === "student") {
    return <StudentDashboard />;
  }

  return <Login />;
}

export default App;