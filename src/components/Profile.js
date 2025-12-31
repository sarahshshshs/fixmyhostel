import React, { useState } from "react";
import "./MyComplaint.css";

export default function ProfilePage({ user }) {
  const [showReset, setShowReset] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const formData = {
    email: user?.email || "amira@student.usm.my",
    matric: user?.matric || "124322",
    role: user?.role || "Student",
    fullName: user?.fullName || "Nur Amira Adawiyyah",
    block: user?.block || "L12 Desasiswa Indah Kembara",
    room: user?.room || "102",
    phone: user?.phone || "+6012-3456789",
  };

  const handleResetPassword = () => {
    setEmailSent(true);
    setTimeout(() => {
      setShowReset(false);
      setEmailSent(false);
    }, 2500);
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>My Profile</h2>
        <p className="profile-subtext">Manage your personal information</p>

        <form className="profile-form">
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={formData.email} disabled />
          </div>

          <div className="form-group">
            <label>Matric Number</label>
            <input type="text" value={formData.matric} disabled />
          </div>

          <div className="form-group">
            <label>Role</label>
            <input type="text" value={formData.role} disabled />
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input type="text" value={formData.fullName} disabled />
          </div>

          <div className="form-row">
            <div className="form-group half">
              <label>Desasiswa</label>
              <input type="text" value={formData.block} disabled />
            </div>
            <div className="form-group half">
              <label>Room Number</label>
              <input type="text" value={formData.room} disabled />
            </div>
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" value={formData.phone} disabled />
          </div>

          <p className="note">
            ⚠️ To update your information, please log in to{" "}
            <strong>Campus Online</strong>.
          </p>

          <div className="reset-section">
            <button
              type="button"
              className="reset-password-btn"
              onClick={() => setShowReset(true)}
            >
              Reset Password
            </button>
          </div>
        </form>
      </div>

      {showReset && (
        <div className="reset-modal">
          <div className="reset-card">
            <h3>Reset Password</h3>
            <p>
              A reset link will be sent to:
              <br />
              <strong>{formData.email}</strong>
            </p>
            {!emailSent ? (
              <>
                <button className="send-btn" onClick={handleResetPassword}>
                  Send Reset Link
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => setShowReset(false)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <p className="sent-msg">✅ Reset link sent! Check your inbox.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
