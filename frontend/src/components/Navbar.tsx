// ─────────────────────────────────────────────────────────
// components/Navbar.tsx — Top navigation bar
// Shows app logo, user name, and logout button
// ─────────────────────────────────────────────────────────

import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <span className="navbar-logo">TaskFlow</span>
        {user && (
          <div className="navbar-user">
            <span className="navbar-name">Hey, {user.name.split(" ")[0]} 👋</span>
            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}