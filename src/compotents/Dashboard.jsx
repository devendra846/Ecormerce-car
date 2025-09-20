import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard({ user, setUser }) {
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <div className="dashboard">
      <header className="header">
        <h2>My Dashboard</h2>
        <div className="user-icon" onClick={() => setShowProfile(!showProfile)}>
          👤
        </div>
      </header>
      <aside className="sidebar">
        <ul>
          <li>Home</li>
          <li>Projects</li>
          <li>Settings</li>
        </ul>
      </aside>
      <main className="content">
        <h3>Welcome, {user.name}</h3>
      </main>
      {showProfile && (
        <div className="profile-dropdown">
          <p>Email: {user.email}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
}
