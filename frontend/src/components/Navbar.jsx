
import { Search, Bell, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <button className="menu-button" aria-label="Menu">
        <Menu size={21}/>
      </button>

      <div className="search-box">
        <Search size={18}/>
        <input placeholder="Search documents, notes..." />
        <span>Ctrl K</span>
      </div>

      <div className="nav-actions">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={20}/>
        </button>

        <button
          className="avatar"
          onClick={() => navigate("/profile")}
        >
          K
        </button>
      </div>
    </header>
  );
}
