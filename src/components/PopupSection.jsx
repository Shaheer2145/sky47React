import React from 'react';
import useSWR from 'swr'
import { useState } from 'react';

function PopupSection({ popup, title = null, img = null }) {

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch('https://sky47.activ8.digital/cms/wp-json/custom/v1/contact-form/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await res.json();
      if (result.success) {
        setStatus('Message sent successfully!');
        setFormData({
          name: '', phone: '', email: '', service: '', message: ''
        });
      } else {
        setStatus('Failed to send message.');
      }
    } catch (err) {
      setStatus('Error sending message.');
    }

    setLoading(false);
  };

  return (
    <>
      <div className="Modal_main">
        <div className={`popup_main ${img === "facilities" ? "book_a_tour_popup" : "talkto_our_experts_popup"}`}>
          <button onClick={() => popup(false)} className="close_btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M2.66683 23.6667L0.333496 21.3333L9.66683 12L0.333496 2.66667L2.66683 0.333332L12.0002 9.66667L21.3335 0.333332L23.6668 2.66667L14.3335 12L23.6668 21.3333L21.3335 23.6667L12.0002 14.3333L2.66683 23.6667Z" fill="#28B25D" />
            </svg>
          </button>
          <div className="left-section">
            <img src={img === "facilities" ? "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Book-Tour-Image.png" : "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Talk-to-our-Experts.png"}
              alt="Customer Support" className="hero-image" />
          </div>

          <div className="right-section">
            <h2 className="section-title">{title ? title : "Connect with Our Experts"} </h2>
            {img == "facilities" ? "" : <p className="section-para"> Get Custom Cloud, AI or Colocation Advice</p>}

            <form id="contactForm" className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-input" name="name" placeholder="Enter your name" required value={formData.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Ph. Number</label>
                  <input
                    type="number"
                    id="phone"
                    name="phone"
                    className="form-input"
                    placeholder="Enter phone number"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="^\+?\d{10,15}$"
                    title="Please enter a valid phone number (10-15 digits, may start with +)"
                  />
                </div>
                {img == "facilities" ? "" : <div className="form-group">
                  <label className="form-label">Company Name</label>
                  <input type="text" className="form-input" name="companyName" placeholder="Enter Company Name....." required value={formData.companyName} onChange={handleChange} />
                </div>}
              </div>

              <div className="form-row">
                {img == "facilities" ? "" : <div className="form-group">
                  <label className="form-label">Designation</label>
                  <input type="text" className="form-input" name="designation" placeholder="Enter Designation......." required value={formData.designation} onChange={handleChange} />
                </div>}
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    placeholder="Enter your email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                {img == "facilities" ? "" :
                  <div className="form-group">
                    <label className="form-label">Select Service</label>
                    <select name="service" className="form-select" required value={formData.service} onChange={handleChange}>
                      <option value="">Choose Services</option>
                      <option value="colocation">Colocation</option>
                      <option value="cloud">Cloud</option>
                      <option value="managed-security">Managed Security</option>
                      <option value="GPUaaS">GPUaaS</option>
                    </select>
                  </div>
                }
                <div className="form-group">
                  <label className="form-label">Select Location</label>
                  <select name="location" className="form-select" required value={formData.location} onChange={handleChange}>
                    <option value="">Choose Location</option>
                    <option value="islamabad">Islamabad</option>
                    <option value="lahore">Lahore</option>
                    <option value="karachi">Karachi</option>
                  </select>
                </div>

              </div>

              <div className="form-group full-width">
                <label className="form-label">Message</label>
                <textarea className="form-textarea" name="message" placeholder="Briefly describe your need or question…"
                  required value={formData.message} onChange={handleChange} ></textarea>
              </div>

              {img == "facilities" ? "" : <div className='form-row checkbox_main'>
                <input type="checkbox" name="gdprConsent" required />
                <p>I consent to the collection and processing of my personal data in accordance with </p>
                <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Sky47’s Privacy Policy.</a>
              </div>}

              <button type="submit" className="submit-button submit-btn" disabled={loading}>
                {loading ? 'Sending...' : img == "facilities" ? "Submit" : 'Request Expert Callback'}
                <img src="https://sky47b.activ8.digital/wp-content/uploads/2025/07/uil_arrow-up.png" alt="Arrow" />
              </button>
              {status && <p style={{ marginTop: '10px' }}>{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
export default PopupSection;

