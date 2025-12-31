import { useState } from "react";
import { FileText, Plus, User, LogOut, Bell } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./MyComplaint.css";

export default function Layout() {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  // Dummy notifications - in a real app, these would come from a backend
  const notifications = [
    { id: 1, text: "Your complaint #C1762094426969 has been resolved.", isNew: true },
    { id: 2, text: "A new maintenance schedule has been posted.", isNew: false },
  ];

  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <div className="complaint-container">
      {/* ===== Header ===== */}
      <header className="main-header">
        <div className="header-content">
          <div className="header-left">
            <img src="/favicon.ico" alt="USM Logo" className="usm-logo" />
            <div className="header-text">
              <h1>FixMyHostel</h1>
              <p>Welcome, Amira</p>
            </div>
          </div>

          <div className="header-right">
            {/* Notification Bell */}
            <div className="notification-container">
              <button
                className="icon-btn notification-btn"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={20} />
                {notifications.some(n => n.isNew) && <span className="notification-badge"></span>}
              </button>

              {showNotifications && (
                <div className="notification-dropdown">
                  <div className="notification-header">
                    <h3>Notifications</h3>
                  </div>
                  <div className="notification-list">
                    {notifications.length > 0 ? (
                      notifications.map((notif) => (
                        <div key={notif.id} className={`notification-item ${notif.isNew ? 'new' : ''}`}>
                          <p>{notif.text}</p>
                        </div>
                      ))
                    ) : (
                      <div className="no-notifications">
                        <Bell size={40} color="#ccc" />
                        <p>No notifications</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <button className="logout-btn" onClick={handleLogout}>
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* ===== Main Navigation Tabs ===== */}
      <nav className="main-tabs">
        <NavLink
          to="/student-dashboard"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <FileText size={18} /> My Complaints
        </NavLink>

        <NavLink
          to="/submit"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <Plus size={18} /> Submit
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <User size={18} /> Profile
        </NavLink>
      </nav>

      {/* ===== Page Content ===== */}
      <Outlet />
    </div>
  );
}