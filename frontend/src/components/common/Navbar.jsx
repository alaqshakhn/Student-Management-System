
import { Search, GraduationCap } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search anything..."
        />
      </div>

      <div className="navbar-right">
        <div className="college-info">
          <GraduationCap size={28} />
          <h3>Daffodil College</h3>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
