import { useState, useRef } from "react";
import { AlertCircle, Upload, Send, X } from "lucide-react";
import "./MyComplaint.css";

export default function Submit() {
  const [attachments, setAttachments] = useState([]);
  const formRef = useRef(null); // reference to form element

  const handleFileChange = (e) => {
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "video/mp4",
      "video/vid"
    ];

    const files = Array.from(e.target.files).filter(file =>
      allowedTypes.includes(file.type)
    );

    if (files.length < e.target.files.length) {
      alert("Some files were rejected. Only MP4, VID, JPEG, JPG, and PNG are allowed.");
    }

    const previews = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
      type: file.type.startsWith("image") ? "image" : "video",
    }));

    setAttachments((prev) => [...prev, ...previews]);
  };

  const removeAttachment = (index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulate submission
    alert("Complaint submitted successfully!");

    console.log("Submitted attachments:", attachments);

    // ✅ Reset form fields
    formRef.current.reset();

    // ✅ Clear attachments
    setAttachments([]);
  };

  return (
    <div className="page-content">
      <div className="submit-form">
        <h2>Submit a Complaint</h2>
        <p>Report any issues with hostel facilities. Available 24/7 for your convenience.</p>

        <div className="emergency-box">
          <AlertCircle size={18} />
          <span>
            For emergency situations (fire, medical, or security issues), call: <strong>999</strong>
          </span>
        </div>

        <form ref={formRef} onSubmit={handleSubmit}>
          <div className="form-row">
            <div>
              <label>Category *</label>
              <select required>
                <option value="">Select category</option>
                <option>Plumbing</option>
                <option>Electrical</option>
                <option>Furniture</option>
                <option>Laundry</option>
                <option>Security</option>
                <option>Others</option>
              </select>
            </div>
            <div>
              <label>Priority *</label>
              <select required>
                <option value="">Select priority</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>
          </div>

          <label>Title *</label>
          <input type="text" placeholder="Brief summary of the issue" required />

          <label>Description *</label>
          <textarea placeholder="Provide detailed information..." required></textarea>

          <label>Attach Image/Video (Optional)</label>
          <label className="upload-btn">
            <Upload size={18} /> Upload Files
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.mp4,.vid"
              multiple
              hidden
              onChange={handleFileChange}
            />
          </label>

          {attachments.length > 0 && (
            <div className="attachments-preview">
              {attachments.map((item, index) => (
                <div key={index} className="preview-item">
                  {item.type === "image" ? (
                    <img src={item.url} alt="Preview" />
                  ) : (
                    <video src={item.url} controls />
                  )}
                  <button
                    type="button"
                    className="remove-preview"
                    onClick={() => removeAttachment(index)}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button type="submit" className="submit-btn">
            <Send size={18} /> Submit Complaint
          </button>
        </form>
      </div>
    </div>
  );
}
