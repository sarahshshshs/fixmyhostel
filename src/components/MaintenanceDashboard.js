import React, { useState } from 'react';
import './AdminDashboard.css'; // reuse same styles
import { useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import { FaEdit } from 'react-icons/fa';


function MaintenanceDashboard() {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [updateData, setUpdateData] = useState({
    status: '',
    remark: '',
  });

    const [searchTerm, setSearchTerm] = useState('');
  // 🟦 NEW: filter state
  const [filter, setFilter] = useState('All');

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };



  const complaints = [
    {
      id: 'C1762356866423',
      status: 'Pending',
      urgency: 'Urgent',
      facility: 'Air Conditioning',
      title: 'bocor',
      description: 'air menitik',
      name: 'john doe',
      phone: '+6012-3456789',
      block: 'Block B, Room 204',
      date: '5 Nov 2025, 11:34 pm',
    },
    {
      id: 'C1762094426969',
      status: 'In Progress',
      urgency: 'High',
      facility: 'Internet/WiFi',
      title: 'wifi problem',
      description: 'cannot connect wifi so slow',
      name: 'john doe',
      phone: '+6012-3456789',
      block: 'Block B, Room 204',
      date: '2 Nov 2025, 10:40 pm',
      remarks: 'Working on the issue',
    },
    {
      id: 'C1762094430111',
      status: 'Resolved',
      urgency: 'Medium',
      facility: 'Plumbing',
      title: 'Tandas tersumbat',
      description: 'flush tidak berfungsi',
      name: 'adam lee',
      phone: '+6013-9876543',
      block: 'Block C, Room 102',
      date: '1 Nov 2025, 9:20 pm',
      remarks: 'Fixed by maintenance team',
    },
  ];

const filteredComplaints = complaints
  .filter((c) => filter === 'All' || c.status === filter)
  .filter((c) =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase())
  );


  const openUpdateForm = (complaint) => {
    setSelectedComplaint(complaint);
    setUpdateData({
      status: complaint.status || '',
      remark: complaint.remarks || '',
    });
    setShowUpdateForm(true);
  };

  const closeUpdateForm = () => {
    setShowUpdateForm(false);
    setSelectedComplaint(null);
  };

  return (
    <div className="admin-container">
      {/* Header */}
      <div className="admin-header">
        <div className="title-section">
          <img src="/favicon.ico" alt="logo" className="logo-icon" />
          <h2>Maintenance Dashboard</h2>
          <span className="welcome-text">Welcome, staff</span>
        </div>

        <div className="header-actions">
          <button className="icon-btn" onClick={toggleNotifications}>🔔</button>
          <button className="logout-btn" onClick={() => navigate("/login")}>
            Logout
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <p className="notif-title">Notifications</p>
              <ul>
                <li>📬 New complaint assigned</li>
                <li>⚙️ System update completed</li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Complaint Section */}
      <div className="manage-section">
{/* Summary Section */}
<div style={{ height: '40px' }}></div>  {/* empty space under header */}
  <div className="summary-grid">
            <div className="card total">
              <h3>Total</h3>
              <p className="big-num">3</p>
              <span>All complaints</span>
            </div>
            <div className="card pending">
              <h3>Pending</h3>
              <p className="big-num">1</p>
              <span>Awaiting assignment</span>
            </div>
            <div className="card progress">
              <h3>In Progress</h3>
              <p className="big-num">1</p>
              <span>Being worked on</span>
            </div>
            <div className="card resolved">
              <h3>Resolved</h3>
              <p className="big-num">1</p>
              <span>Successfully closed</span>
            </div>
          </div>

{/* Complaint Section */}
<div className="complaint-wrapper">
    <div className="search-container">
  <input
    type="text"
    placeholder="Search complaints..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
  <FaSearch className="search-icon" />
</div>
<div className="filter-header">
  {/* Filter Tabs inside the same container */}
  <div className="filter-tabs">
    {["All", "Pending", "In Progress", "Resolved"].map((tab) => (
      <button
        key={tab}
        className={`filter-btn ${filter === tab ? "active" : ""}`}
        onClick={() => setFilter(tab)}
      >
        {tab}
      </button>
    ))}
  </div>

</div>

  {/* Complaint List */}
  <div className="complaint-list">
    {filteredComplaints.map((c) => (
      <div key={c.id} className="complaint-card">
        <div className="tags">
          <span className={`tag status-${c.status.toLowerCase()}`}>{c.status}</span>
          {c.urgency && <span className="tag urgency">{c.urgency}</span>}
          {c.facility && <span className="tag facility">{c.facility}</span>}
          <span className="complaint-id">#{c.id}</span>
        </div>

         <h4 style={{ fontSize: '1.2rem' }}>{c.title}</h4>
        <p>{c.description}</p>

        <hr className="divider" />  {/* Line after complainant info */}

        <div className="complaint-info">
          <div>
            <p>👤 {c.name}</p>
            <p>📞 {c.phone}</p>
          </div>
          <div>
            <p>📍 {c.block}</p>
            <p>📅 {c.date}</p>
          </div>
        </div>
          <hr className="divider" />   {/* Line after description */}
{c.assigned ? (
  <p><strong>Assigned to:</strong> {c.assigned}</p>
) : (
  <p style={{ color: 'gray' }}><strong>Assigned to:</strong> Not yet assigned</p>
)}
 <hr className="divider" />  {/* Line after complainant info */}
        {c.remarks && (
          <p>
            <strong>Remark:</strong> {c.remarks}
          </p>
        )}

          <hr className="divider" />   {/* Line after description */}

        <button
  className="update-btn"
  onClick={() => openUpdateForm(c)}
>
  <FaEdit style={{ marginRight: '6px' }} /> Update Status
</button>

      </div>
    ))}
  </div>
</div>
</div>

      {/* Popup Form */}
      {showUpdateForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Update Complaint Status</h3>
            <p>Update the status and add remark</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(`Status updated for ${selectedComplaint.id}`);
                closeUpdateForm();
              }}
            >
              <label>Status</label>
              <select
                value={updateData.status}
                onChange={(e) =>
                  setUpdateData({ ...updateData, status: e.target.value })
                }
                required
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>

              <label>Remark</label>
              <textarea
                rows="3"
                placeholder="Enter remark"
                value={updateData.remark}
                onChange={(e) =>
                  setUpdateData({ ...updateData, remark: e.target.value })
                }
              ></textarea>

              <div className="modal-buttons">
                <button type="submit" className="save-btn">Save</button>
                <button type="button" className="cancel-btn" onClick={closeUpdateForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
<footer className="footer">
  © 2025 Hostel Complaint Management System – USM
</footer>

    </div>
  );
}

export default MaintenanceDashboard;
