import React, { useState } from "react";
import {
  TrendingUp,
  AlertTriangle,
  Clock,
  CheckCircle,
  AlertCircle,
  MapPin,
  Calendar,
  Video,
  X,
  MessageSquare,
  Star,
  Check
} from "lucide-react";
import "./MyComplaint.css";

export default function Complaint() {
  const [complaintTab, setComplaintTab] = useState("all");
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  
  // --- FEEDBACK STATE ---
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [selectedForFeedback, setSelectedForFeedback] = useState(null);
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedbackComment, setFeedbackComment] = useState("");
  
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [previewMedia, setPreviewMedia] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  // === COMPLAINT DATA ===
  const [complaints, setComplaints] = useState([
    {
      id: "C176235719485",
      title: "Wardrobe Door",
      description: "Wardrobe door is detached/unhinged.",
      category: "Furniture",
      priority: "Urgent",
      status: "pending",
      location: "L12 Desasiswa Indah Kembara, Room 102",
      date: "5 Nov 2025, 11:15 pm",
      attachments: [{ type: "image", url: "/ref1.jpeg" }],
    },
    {
      id: "C176235719486",
      title: "Broken room light",
      description: "Light does not turn on after changing the bulb.",
      category: "Electrical",
      priority: "Medium",
      status: "inprogress",
      location: "L12 Desasiswa Indah Kembara, Room 102",
      date: "4 Nov 2025, 09:00 am",
      attachments: [{ type: "image", url: "/ref2.jpeg" }],
    },
    // --- NEW RESOLVED COMPLAINT FOR FEEDBACK DEMO ---
    {
      id: "C1762094426969",
      title: "Wifi Problem",
      description: "Cannot connect to wifi, speed is very slow.",
      category: "Internet/WiFi",
      priority: "High",
      status: "resolved",
      location: "L12 Desasiswa Indah Kembara, Room 102",
      date: "2 Nov 2025, 10:40 pm",
      assignedTo: "Pakcik Samad",
      adminRemarks: "Wifi router reset and reconfigured.",
      resolvedDate: "2 Nov 2025, 10:48 pm",
      feedback: null // No feedback yet
    },
    {
      id: "C176209456789",
      title: "laundry Problem",
      description: "laundry not working",
      category: "Internet/WiFi",
      priority: "Medium",
      status: "resolved",
      location: "L12 Desasiswa Indah Kembara, Room 102",
      date: "1 Nov 2025, 5:40 pm",
      attachments: [{ type: "image", url: "/dobi.jpeg" }],
      assignedTo: "Encik Amin",
      adminRemarks: "Repaired.",
      resolvedDate: "1 Nov 2025, 8:48 pm",
      feedback: null // No feedback yet
    }
  ]);

  const statusData = [
    { key: "total", title: "Total", count: complaints.length, icon: <TrendingUp />, color: "blue" },
    { key: "pending", title: "Pending", count: complaints.filter((c) => c.status === "pending").length, icon: <AlertTriangle />, color: "yellow" },
    { key: "inprogress", title: "In Progress", count: complaints.filter((c) => c.status === "inprogress").length, icon: <Clock />, color: "purple" },
    { key: "resolved", title: "Resolved", count: complaints.filter((c) => c.status === "resolved").length, icon: <CheckCircle />, color: "green" },
  ];

  const filtered = complaintTab === "all" ? complaints : complaints.filter((c) => c.status === complaintTab);

  const handleWithdraw = (complaint) => {
    setSelectedComplaint(complaint);
    setShowWithdrawModal(true);
  };

  const confirmWithdraw = () => {
    setComplaints((prev) => prev.filter((c) => c.id !== selectedComplaint.id));
    setShowWithdrawModal(false);
    setSelectedComplaint(null);
    setSuccessMsg(`Complaint ${selectedComplaint.id} withdrawn successfully!`);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  const openPreview = (media) => setPreviewMedia(media);

  // --- OPEN FEEDBACK MODAL ---
  const handleOpenFeedback = (complaint) => {
    setSelectedForFeedback(complaint);
    setFeedbackRating(0);
    setHoverRating(0);
    setFeedbackComment("");
    setShowFeedbackModal(true);
  };

  // --- SUBMIT FEEDBACK ---
  const handleSubmitFeedback = () => {
    if (feedbackRating === 0) {
      alert("Please select a rating.");
      return;
    }
    // Update complaint state with new feedback
    setComplaints(prev => prev.map(c => 
      c.id === selectedForFeedback.id 
      ? { ...c, feedback: { rating: feedbackRating, comment: feedbackComment, date: "Just now" } } 
      : c
    ));
    setShowFeedbackModal(false);
    setSuccessMsg("Feedback submitted successfully!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  return (
    <div className="page-content">
      {/* Success Toast */}
      {successMsg && (
        <div className="top-success-toast">
          <p>{successMsg}</p>
          <button className="close-btn" onClick={() => setSuccessMsg("")}>
            <X size={18} />
          </button>
        </div>
      )}

      {/* Status Summary */}
      <div className="card-grid">
        {statusData.map((card) => (
          <div key={card.key} className={`status-card border-${card.color}`}>
            <div className="card-header">
              <p>{card.title}</p>
              {card.icon}
            </div>
            <h2>{card.count}</h2>
          </div>
        ))}
      </div>

      {/* Complaints List */}
      <div className="complaints-section">
        <div className="tab-container complaint-tabs">
          <button onClick={() => setComplaintTab("all")} className={complaintTab === "all" ? "active" : ""}>All ({complaints.length})</button>
          {statusData.slice(1).map((t) => (
            <button key={t.key} onClick={() => setComplaintTab(t.key)} className={complaintTab === t.key ? "active" : ""}>{t.title} ({t.count})</button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="complaint-list">
            {filtered.map((c) => (
              <div key={c.id} className="complaint-card">
                <div className="complaint-content">
                  <div className="complaint-tags">
                    <span className={`status-tag ${c.status}`}>{c.status}</span>
                    <span className={`priority-tag ${c.priority.toLowerCase()}`}>{c.priority}</span>
                    <span className="category-tag">{c.category}</span>
                    <span className="complaint-id">#{c.id}</span>
                  </div>

                  <h3>{c.title}</h3>
                  <p className="complaint-desc">{c.description}</p>

                  <div className="complaint-info">
                    <div><MapPin size={16} /> {c.location}</div>
                    <div><Calendar size={16} /> {c.date}</div>
                  </div>

                 {/* ======= UPDATED RESOLVED SECTION ======= */}
                 {c.status === "resolved" && (
                    <div style={{ marginTop: '14px' }}>
                      {/* 1. Green Resolved Line */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#059669', fontSize: '13px', fontWeight: '600', marginBottom: '4px' }}>
                        <Check size={16} />
                        <span>Resolved on {c.resolvedDate}</span>
                      </div>

                      {/* 2. Remarks Line Below */}
                      {c.adminRemarks && (
                        <p style={{ fontSize: '13px', color: '#4b5563', margin: '0 0 0 2px' }}>
                          <span style={{fontWeight: '600'}}>Admin Remarks:</span> {c.adminRemarks}
                        </p>
                      )}
                    </div>
                  )}
                  {/* ====================================== */}

                  {/* Withdraw Button (Only if pending) */}
                  {c.status === "pending" && (
                    <button className="withdraw-btn" onClick={() => handleWithdraw(c)}>
                      Withdraw
                    </button>
                  )}

                  {/* Provide Feedback Button (Only if resolved AND no feedback yet) */}
                  {c.status === "resolved" && !c.feedback && (
                    // NOTE: This relies on the .feedback-btn CSS class being present!
                    <button className="feedback-btn" onClick={() => handleOpenFeedback(c)}>
                      <MessageSquare size={16} /> Provide Feedback
                    </button>
                  )}

                  {/* Show Feedback (If already submitted) */}
                  {c.feedback && (
                    <div className="feedback-display" style={{ marginTop: '15px', padding: '10px', background: '#f9f9f9', borderRadius: '8px', border: '1px solid #eee' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '5px' }}>
                        <span style={{fontWeight: '600', fontSize: '14px', color: '#333'}}>Your Feedback</span>
                        <div style={{ display: 'flex', gap: '2px' }}>
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} fill={i < c.feedback.rating ? "#fbbf24" : "#e4e4e7"} stroke="none" />
                          ))}
                        </div>
                      </div>
                      <p style={{ fontStyle: 'italic', color: '#555', fontSize: '14px', margin: 0 }}>"{c.feedback.comment}"</p>
                    </div>
                  )}
                </div>

                {/* Attachments Preview */}
                {c.attachments && c.attachments.length > 0 && (
                  <div className="attachments">
                    {c.attachments.map((file, i) => (
                      <div key={i} className="attachment-item" onClick={() => openPreview(file)}>
                        {file.type === "image" ? <img src={file.url} alt="attachment" /> : <div className="video-thumb"><Video size={20} /><p>Video</p></div>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="no-complaint">
            <AlertCircle size={40} />
            <p>No complaints found</p>
          </div>
        )}
      </div>

      {/* === WITHDRAW MODAL === */}
      {showWithdrawModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Withdraw Complaint</h3>
            <p>Are you sure you want to withdraw complaint <strong>#{selectedComplaint.id}</strong>?</p>
            <div className="modal-actions">
              <button onClick={confirmWithdraw} className="confirm-btn">Yes, Withdraw</button>
              <button onClick={() => setShowWithdrawModal(false)} className="cancel-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* === BEAUTIFUL FEEDBACK MODAL === */}
      {showFeedbackModal && (
        <div className="modal-overlay">
          {/* This container relies on .feedback-modal-box CSS class */}
          <div className="feedback-modal-box">
            
            {/* Header */}
            <div className="fb-modal-header">
              <h3>Provide Feedback</h3>
              <button className="fb-modal-close" onClick={() => setShowFeedbackModal(false)}>
                <X size={20} />
              </button>
            </div>
            <p className="fb-modal-subtitle">Rate the quality of service and provide your comments.</p>

            {/* Form */}
            <div className="fb-form">
              {/* Stars */}
              <label className="fb-label">Rating *</label>
              <div className="star-rating-container">
                <div className="stars-wrapper">
                  {[...Array(5)].map((_, index) => {
                    const ratingValue = index + 1;
                    return (
                      <Star
                        key={index}
                        size={32} 
                        // Logic: If hovering, fill yellow up to hover index. If not, fill up to selected rating.
                        fill={ratingValue <= (hoverRating || feedbackRating) ? "#fbbf24" : "transparent"} 
                        // Border color logic
                        color={ratingValue <= (hoverRating || feedbackRating) ? "#fbbf24" : "#d1d5db"}
                        strokeWidth={1.5}
                        className="star-icon"
                        onClick={() => setFeedbackRating(ratingValue)}
                        onMouseEnter={() => setHoverRating(ratingValue)}
                        onMouseLeave={() => setHoverRating(0)}
                        style={{ cursor: 'pointer', transition: 'transform 0.1s' }}
                      />
                    );
                  })}
                </div>
                <span className="rating-label-text">
                  {feedbackRating > 0 ? `${feedbackRating} / 5 stars` : "Select a rating"}
                </span>
              </div>

              {/* Comment Box */}
              <label className="fb-label">Comments *</label>
              <textarea
                className="fb-textarea"
                placeholder="Share your experience and suggestions for improvement..."
                value={feedbackComment}
                onChange={(e) => setFeedbackComment(e.target.value)}
              ></textarea>
            </div>

            {/* Actions */}
            <div className="fb-modal-actions">
              <button className="btn-submit-fb" onClick={handleSubmitFeedback}>Submit Feedback</button>
              <button className="btn-cancel-fb" onClick={() => setShowFeedbackModal(false)}>Cancel</button>
            </div>

          </div>
        </div>
      )}

      {/* === MEDIA PREVIEW MODAL === */}
      {previewMedia && (
        <div className="modal-overlay" onClick={() => setPreviewMedia(null)}>
          <div className="modal-box preview-box" onClick={(e) => e.stopPropagation()}>
            {previewMedia.type === "image" ? (
              <img src={previewMedia.url} alt="Preview" className="preview-media" />
            ) : (
              <video src={previewMedia.url} controls className="preview-media" />
            )}
            <button className="cancel-btn" onClick={() => setPreviewMedia(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}