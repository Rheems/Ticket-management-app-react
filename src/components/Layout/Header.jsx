import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div
            className="logo"
            onClick={() => handleNavigation("/")}
            style={{ cursor: "pointer" }}
          >
            <h2>TicketMaster</h2>
          </div>
          <div className="nav-links">
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => handleNavigation("/dashboard")}
                  className="nav-link"
                >
                  Dashboard
                </button>
                <button
                  onClick={() => handleNavigation("/tickets")}
                  className="nav-link"
                >
                  Tickets
                </button>
                <button onClick={handleLogout} className="btn-secondary">
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleNavigation("/login")}
                  className="btn-secondary"
                >
                  Login
                </button>
                <button
                  onClick={() => handleNavigation("/login")}
                  className="btn-primary"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
