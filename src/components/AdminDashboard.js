import React, { useState } from 'react';
import './AdminDashboard.css';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaEdit, FaPlus, FaStar } from 'react-icons/fa';
// Import Recharts components
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';

function AdminDashboard() {
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('analytics'); // Defaulting to analytics to see changes
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [updateData, setUpdateData] = useState({
    status: '',
    staff: '',
    remark: '',
  });
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleNotifications = () => setShowNotifications(!showNotifications);

  // === ANALYTICS DATA (Matches your screenshots) ===
  const blockData = [
    { name: 'Block A', complaints: 0 },
    { name: 'Block B', complaints: 3 }, 
    { name: 'Block C', complaints: 1 },
    { name: 'Block D', complaints: 0 },
  ];

  const priorityData = [
    { name: 'High', value: 67, color: '#ff4d4f' }, // Red
    { name: 'Normal', value: 33, color: '#faad14' }, // Orange
    { name: 'Low', value: 0, color: '#52c41a' }, // Green
  ];

  const ratingData = [
    { name: '1 Star', count: 0 },
    { name: '2 Stars', count: 0 },
    { name: '3 Stars', count: 0 },
    { name: '4 Stars', count: 0 },
    { name: '5 Stars', count: 1 }, // Green
  ];

  const recentFeedback = [
    {
      id: 1,
      user: "john doe",
      complaintId: "#C1762094426969",
      category: "Internet/WiFi",
      comment: "mantap pak samad. thank you",
      assigned: "pakcik samad",
      date: "2 Nov 2025, 10:49 pm",
      rating: 5
    }
  ];

  // === EXISTING DATA (Manage & Staff) ===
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
      status: 'Resolved',
      urgency: 'High',
      facility: 'Internet/WiFi',
      title: 'wifi problem',
      description: 'cannot connect wifi so slow',
      name: 'john doe',
      phone: '+6012-3456789',
      block: 'Block B, Room 204',
      date: '2 Nov 2025, 10:40 pm',
      assigned: 'pakcik samad',
      remarks: 'betulkan wifi',
      feedback: {
        text: '"mantap pak samad. thank you"',
        rating: 5,
        submitted: '2 Nov 2025, 10:49 pm',
      },
    },
    {
      id: 'C1762458866424',
      status: 'Pending',
      urgency: 'Medium',
      facility: 'Plumbing',
      title: 'sink tersumbat',
      description: 'sink air tidak keluar dengan lancar',
      name: 'ali ahmad',
      phone: '+6011-5678910',
      block: 'Block C, Room 108',
      date: '6 Nov 2025, 09:20 am',
    },
    {
      id: 'C1762458866425',
      status: 'Pending',
      urgency: 'Low',
      facility: 'Electricity',
      title: 'lampu berkelip',
      description: 'lampu study desk berkelip bila buka suis',
      name: 'siti nur',
      phone: '+6019-2223344',
      block: 'Block A, Room 305',
      date: '6 Nov 2025, 10:45 am',
    },
    {
      id: 'C1762215274119',
      status: 'Resolved',
      urgency: 'High',
      facility: 'Furniture',
      title: 'almari roboh',
      description: 'almari katil a roboh',
      name: 'john doe',
      phone: '+6012-3456789',
      block: 'Block B, Room 204',
      date: '4 Nov 2025, 08:14 am',
      assigned: 'pak samad',
      remarks: 'almari rosak, ganti baru',
      resolvedDate: '5 Nov 2025, 01:12 pm',
    },
  ];

  const staffList = [
    { name: "Ahmad bin Hassan", status: "Moderate", totalAssignments: 15, email: "ahmad.technician@usm.my", phone: "+60123456789", joinedDate: "15 Jan 2024", inProgress: 3, pending: 2, resolved: 10 },
    { name: "Siti Nurhaliza", status: "Available", totalAssignments: 3, email: "siti.maintenance@usm.my", phone: "+60129876543", joinedDate: "20 Feb 2024", inProgress: 0, pending: 1, resolved: 7 },
    { name: "Mohd Faizal", status: "Available", totalAssignments: 8, email: "faizal.tech@usm.my", phone: "+60134567890", joinedDate: "10 Mar 2024", inProgress: 2, pending: 1, resolved: 5 },
  ];

  // === CALCULATIONS ===
  const filteredComplaints = complaints
    .filter((c) => activeFilter === 'All' || c.status === activeFilter)
    .filter((c) => c.title.toLowerCase().includes(searchTerm.toLowerCase()));

  const openUpdateForm = (complaint) => {
    setSelectedComplaint(complaint);
    setUpdateData({
      status: complaint.status || '',
      staff: complaint.assigned || '',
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
          <h2>FixMyHostel </h2>
          <span className="welcome-text">Welcome, Admin!</span>
        </div>

        <div className="header-actions">
          <div className="notification-wrapper">
            <button className="icon-btn" onClick={toggleNotifications}>🔔</button>
            {showNotifications && (
              <div className="notification-dropdown">
                <p className="notif-title">Notifications</p>
                <ul>
                  <li>🧰 3 new complaints received</li>
                  <li>✅ Complaint #C176235 resolved</li>
                  <li>⚙️ System maintenance scheduled</li>
                </ul>
              </div>
            )}
          </div>
          <button className="logout-btn" onClick={() => navigate('/login')}>Logout</button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="nav-tabs">
        <button className={activeTab === 'manage' ? 'active' : ''} onClick={() => setActiveTab('manage')}>📋 Manage Complaints</button>
        <button className={activeTab === 'analytics' ? 'active' : ''} onClick={() => setActiveTab('analytics')}>📊 Analytics</button>
        <button className={activeTab === 'staff' ? 'active' : ''} onClick={() => setActiveTab('staff')}>👥 Staff Management</button>
      </div>

      {/* STAFF TAB */}
      {activeTab === 'staff' && (
        <div className="staff-section">
          <div className="summary-grid">
            <div className="card total"><h3>Total Staff</h3><p className="big-num">{staffList.length}</p><p>Maintenance technicians</p></div>
            <div className="card available"><h3>Available</h3><p className="big-num">2</p><p>No active work</p></div>
            <div className="card active"><h3>Active Work</h3><p className="big-num">19</p><p>In progress</p></div>
            <div className="card completed"><h3>Completed</h3><p className="big-num">49</p><p>Total resolved</p></div>
          </div>
          <div className="staff-directory">
            <div className="directory-header">
              <h3>Maintenance Staff Directory</h3>
              <button className="add-user-btn" onClick={() => setShowAddUserModal(true)}><FaPlus className="add-icon" /> Add User</button>
            </div>
            <div className="staff-cards">
              {staffList.map((staff, index) => (
                <div key={index} className="staff-item">
                  <h4>{staff.name}</h4>
                  <div className="status-row">
                    <span className={`badge ${staff.status === 'Available' ? 'badge-available' : 'badge-moderate'}`}>{staff.status}</span>
                    <span className="total-assignments">Total Assignments: {staff.totalAssignments}</span>
                  </div>
                  <div className="staff-info">
                    <div className="contact-row"><p><span className="icon">📧</span> {staff.email}</p></div>
                    <p className="joined-date"><span className="icon">📅</span> Joined {staff.joinedDate}</p>
                  </div>
                  <hr className="divider" />
                  <div className="staff-stats">
                    <div className="stat"><span className="number">{staff.inProgress}</span><span className="label">In Progress</span></div>
                    <div className="stat"><span className="number">{staff.pending}</span><span className="label">Pending</span></div>
                    <div className="stat"><span className="number">{staff.resolved}</span><span className="label">Resolved</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MANAGE TAB */}
      {activeTab === 'manage' && (
        <div className="manage-section">
          <div className="summary-grid">
            <div className="card total"><h3>Total</h3><p className="big-num">5</p><span>All complaints</span></div>
            <div className="card pending"><h3>Pending</h3><p className="big-num">3</p><span>Awaiting assignment</span></div>
            <div className="card progress"><h3>In Progress</h3><p className="big-num">0</p><span>Being worked on</span></div>
            <div className="card resolved"><h3>Resolved</h3><p className="big-num">2</p><span>Successfully closed</span></div>
          </div>

          <div className="complaint-wrapper">
            <div className="search-container">
              <input type="text" placeholder="Search complaints..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              <FaSearch className="search-icon" />
            </div>
            <div className="filter-tabs">
              {['All', 'Pending', 'In Progress', 'Resolved'].map((status) => (
                <button key={status} className={activeFilter === status ? 'active' : ''} onClick={() => setActiveFilter(status)}>
                  {status} ({status === 'All' ? complaints.length : complaints.filter((c) => c.status === status).length})
                </button>
              ))}
            </div>
            <div className="complaint-list">
              {filteredComplaints.length > 0 ? (
                filteredComplaints.map((c) => (
                  <div key={c.id} className="complaint-card">
                    <div className="tags">
                      <span className={`tag status-${c.status.toLowerCase()}`}>{c.status}</span>
                      {c.urgency && <span className="tag urgency">{c.urgency}</span>}
                      {c.facility && <span className="tag facility">{c.facility}</span>}
                      <span className="complaint-id">#{c.id}</span>
                    </div>
                    <h4 style={{ fontSize: '1.2rem' }}>{c.title}</h4>
                    <p>{c.description}</p>
                    <hr className="divider" />
                    <div className="complaint-info">
                      <div><p>👤 {c.name}</p><p>📞 {c.phone}</p></div>
                      <div><p>📍 {c.block}</p><p>📅 {c.date}</p></div>
                    </div>
                    <hr className="divider" />
                    {c.assigned ? <p><strong>Assigned to:</strong> {c.assigned}</p> : <p style={{ color: 'gray' }}><strong>Assigned to:</strong> Not yet assigned</p>}
                    {c.remarks && <p><strong>Admin Remarks:</strong> {c.remarks}</p>}
                    <hr className="divider" />
                    {c.status === 'Resolved' && <p className="resolved-date">✔ Resolved on {c.resolvedDate || c.date}</p>}
                    {c.feedback ? (
                      <div className="feedback-box">
                        <div><p>💬 Student Feedback</p><blockquote>{c.feedback.text}</blockquote><small>Submitted on {c.feedback.submitted}</small></div>
                        <div className="rating">⭐⭐⭐⭐⭐ {c.feedback.rating} / 5</div>
                      </div>
                    ) : (
                      <p style={{ color: 'gray', marginTop: '8px' }}>No feedback provided yet</p>
                    )}
                    <hr className="divider" />
                    <button className="update-btn" onClick={() => openUpdateForm(c)}><FaEdit style={{ marginRight: '6px' }} /> Update Status</button>
                  </div>
                ))
              ) : (<p style={{ textAlign: 'center', color: 'gray' }}>No complaints found.</p>)}
            </div>
          </div>
        </div>
      )}

      {/* 🟦 ANALYTICS TAB (UPDATED) */}
      {activeTab === 'analytics' && (
        <div className="analytics-dashboard">
          
          {/* 1. Monthly Report Generator */}
          <div className="report-generator-card">
            <div className="card-header">
              <h3>📄 Monthly Report Generator</h3>
              <p>Generate detailed monthly performance reports</p>
            </div>
            <div className="generator-controls">
              <div className="control-group">
                <label>Month</label>
                <select defaultValue="November">
                  <option>January</option>
                  <option>February</option>
                  <option>March</option>
                  <option>April</option>
                  <option>May</option>
                  <option>June</option>
                  <option>July</option>
                  <option>August</option>
                  <option>September</option>
                  <option>October</option>
                  <option>November</option>
                  <option>December</option>
                </select>
              </div>
              <div className="control-group">
                <label>Year</label>
                <select defaultValue="2025">
                  <option>2025</option>
                  <option>2024</option>
                </select>
              </div>
              <button className="generate-btn-dark">Generate Report</button>
            </div>
          </div>

          {/* 2. Key Metrics Grid */}
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-header">Total Complaints <span style={{color: '#007bff'}}>↗</span></div>
              <h2 style={{color: '#007bff'}}>5</h2>
              <p>All time</p>
            </div>
            <div className="metric-card">
              <div className="metric-header">Avg Resolution Time <span style={{color: '#8884d8'}}>🕒</span></div>
              <h2 style={{color: '#8884d8'}}>14.5h</h2>
              <p>Average hours</p>
            </div>
            <div className="metric-card">
              <div className="metric-header">Feedback Count <span style={{color: '#ffc658'}}>⭐</span></div>
              <h2 style={{color: '#ffc658'}}>1</h2>
              <p>Total feedback</p>
            </div>
            <div className="metric-card">
              <div className="metric-header">Avg Rating <span style={{color: '#82ca9d'}}>★</span></div>
              <h2 style={{color: '#82ca9d'}}>5.0</h2>
              <p>Satisfaction score</p>
            </div>
          </div>

          {/* 3. Charts Row 1: Block & Priority */}
          <div className="charts-row">
            {/* Complaints by Block (Bar Chart) */}
            <div className="chart-card half-width">
              <h4>Complaints by Block</h4>
              <p className="subtext">Distribution across hostel blocks</p>
              <div style={{ width: '100%', height: 250 }}>
                <ResponsiveContainer>
                  <BarChart data={blockData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    {/* Purple Bar color matches screenshot */}
                    <Bar dataKey="complaints" fill="#8884d8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Complaints by Priority (Pie Chart) */}
            <div className="chart-card half-width">
              <h4>Complaints by Priority</h4>
              <p className="subtext">Urgency level distribution</p>
              <div style={{ width: '100%', height: 250 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={priorityData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={0}
                      dataKey="value"
                    >
                      {priorityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="middle" align="right" layout="vertical" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* 4. Charts Row 2: Feedback Distribution */}
          <div className="chart-card full-width">
            <h4>Feedback Rating Distribution</h4>
            <p className="subtext">Student satisfaction ratings breakdown</p>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <BarChart data={ratingData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis type="number" allowDecimals={false} domain={[0, 1]} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  {/* Green Bar color matches screenshot */}
                  <Bar dataKey="count" fill="#00C49F" barSize={60} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 5. Recent Feedback Section */}
          <div className="recent-feedback-card">
            <h4>Recent Feedback</h4>
            <p className="subtext">Latest student feedback and ratings</p>
            
            {recentFeedback.map(fb => (
              <div key={fb.id} className="feedback-item">
                <div className="fb-header">
                  <span className="fb-user">{fb.user}</span>
                  <div className="fb-stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} color={i < fb.rating ? "#ffc107" : "#e4e5e9"} />
                    ))}
                    <span className="fb-rating-text">{fb.rating}/5</span>
                  </div>
                </div>
                <div className="fb-meta">
                  Complaint {fb.complaintId} <br/>
                  {fb.category}
                </div>
                <p className="fb-comment">"{fb.comment}"</p>
                <div className="fb-footer">
                   Assigned to: {fb.assigned} <br/>
                   {fb.date}
                </div>
              </div>
            ))}
          </div>

          <div style={{ height: '40px' }}></div>
        </div>
      )}

      {/* UPDATE STATUS MODAL */}
      {showUpdateForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Update Complaint Status</h3>
            <form onSubmit={(e) => { e.preventDefault(); alert(`Status updated!`); closeUpdateForm(); }}>
              <label>Status</label>
              <select value={updateData.status} onChange={(e) => setUpdateData({ ...updateData, status: e.target.value })} required>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
              <label>Assign To</label>
              <input type="text" value={updateData.staff} onChange={(e) => setUpdateData({ ...updateData, staff: e.target.value })} required />
              <label>Remark</label>
              <textarea rows="3" value={updateData.remark} onChange={(e) => setUpdateData({ ...updateData, remark: e.target.value })}></textarea>
              <div className="modal-buttons">
                <button type="submit" className="save-btn">Save</button>
                <button type="button" className="cancel-btn" onClick={closeUpdateForm}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD USER MODAL */}
      {showAddUserModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setShowAddUserModal(false)}>✕</button>
            <h3>Add New User</h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('User created!'); setShowAddUserModal(false); }}>
               <label>Full Name *</label><input type="text" required />
               <label>Email *</label><input type="email" required />
               <label>Password *</label><input type="password" required />
               <div className="modal-buttons"><button type="submit" className="save-btn">Create User</button></div>
            </form>
          </div>
        </div>
      )}

      <footer className="footer">© 2025 FixMyHostel System - USM</footer>
    </div>
  );
}

export default AdminDashboard;