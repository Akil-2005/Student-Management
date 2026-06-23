import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send, CheckCircle2 } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section">
        <div className="section-header">
          <span className="section-tag">Get in Touch</span>
          <h2>Connect With Our Campus</h2>
          <p>Have questions about implementation, pricing, or setting up a pilot program? Contact our support office.</p>
        </div>

        <div className="grid-2">

          {/* Contact Details & Info */}
          <div className="contact-info-column">
            <div className="campus-badge">
              <span>Primary Node</span>
            </div>

            <h3 className="contact-info-title">Anna University Regional Campus Madurai</h3>
            <p className="contact-info-subtitle">
              Providing digital transformation, administrative support, and research execution services.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4>Campus Location</h4>
                  <p>NH-7 Kanyakumari National Highway,Keelakuilkudi Road, Madurai-625019, Tamilnadu.</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <h4>Official Inquiries</h4>
                  <p>www.annauniv.edu/p</p>
                  <p>coe1.annauniv.edu</p>
                  <p>www.aukdc.edu.in</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <h4>Contact Desk</h4>
                  <p>Student Section: 0452-2555 544</p>
                  <p>Email: helpdesk@autmdu.in</p>
                  <p>Email: dean@autmdu.ac.in</p>
                  <p>Placements: tpo_aurcm@autmdu.in</p>
                </div>
              </div>
            </div>

            {/* Stylized Local Map representation */}
            <div className="mock-map-card">
              <div className="map-marker-pin">
                <div className="pin-pulse"></div>
                <MapPin size={24} className="pin-icon" />
              </div>
              <span className="map-label">Anna University RCM Campus</span>
              <span className="map-coordinates">NH-7, Kanyakumari National Highway, Keelakuilkudi Rd, Madurai, Tamil Nadu 625006</span>
            </div>
          </div>  

          {/* Contact Form Container */}
          <div className="contact-form-column">
            <div className="form-card">
              {isSubmitted ? (
                <div className="form-success-state fade-in">
                  <div className="success-icon-wrapper">
                    <CheckCircle2 size={48} className="success-icon" />
                  </div>
                  <h3>Message Sent Successfully!</h3>
                  <p>Thank you for reaching out. A representative from our Madurai admissions and support desk will email you within 24 hours.</p>
                  <button className="btn btn-secondary w-full" onClick={() => setIsSubmitted(false)}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-header">
                    <h3>Send Us a Message</h3>
                    <p>Enter your contact parameters and query detail.</p>
                  </div>

                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Dr. A. Ramesh"
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Work Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. name@college.edu.in"
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Describe your college requirements, student strength, or demo request..."
                      className="form-textarea"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-full form-submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner"></span> Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
