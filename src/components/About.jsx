import React from 'react';
import { Layers, Database, RefreshCw, BarChart2, ShieldCheck, Zap } from 'lucide-react';
import './About.css';

export default function About() {
  const highlights = [
    {
      icon: <Layers className="highlight-icon" size={22} />,
      title: "Easy-to-use Interface",
      desc: "Designed with modern UX principles so staff and students can navigate without training."
    },
    {
      icon: <Database className="highlight-icon" size={22} />,
      title: "Centralized Data System",
      desc: "Single source of truth for attendance, marksheets, and student profile records."
    },
    {
      icon: <RefreshCw className="highlight-icon" size={22} />,
      title: "Real-time Updates",
      desc: "Instant notifications sent to students and parents the moment database records update."
    }
  ];

  const stats = [
    { value: "4,500+", label: "Active Students" },
    { value: "180+", label: "Faculty & HODs" },
    { value: "95%", label: "Manual Effort Saved" },
    { value: "100%", label: "Paperless Operations" }
  ];

  return (
    <section className="about-section" id="about">
      <div className="section">
        <div className="grid-2">
          
          <div className="about-content">
            <div className="section-tag">About The System</div>
            <h2 className="about-title">Built for Academic Excellence</h2>
            <p className="about-description">
              Our Student Management System is built specifically to address the unique administrative challenges faced by modern Indian colleges. Engineered to simplify complex operations at <strong>Anna University Regional Campus Madurai</strong>, the system connects administration, faculty, and students on a unified, high-performing hub.
            </p>
            <p className="about-subdescription">
              From tracking daily attendance hourly to generating end-of-semester mark analyses, it ensures maximum data integrity, removes manual transcription errors, and accelerates overall institutional efficiency.
            </p>

            <div className="highlights-list">
              {highlights.map((h, i) => (
                <div key={i} className="highlight-item">
                  <div className="highlight-icon-wrapper">
                    {h.icon}
                  </div>
                  <div>
                    <h4 className="highlight-item-title">{h.title}</h4>
                    <p className="highlight-item-desc">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-visual">
            <div className="about-stats-card">
              <div className="stats-header">
                <h3>Anna University Campus Madurai</h3>
                <p>Regional Campus Madurai Operational Impact</p>
              </div>
              
              <div className="stats-grid">
                {stats.map((stat, i) => (
                  <div key={i} className="stat-card">
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="stats-footer">
                <div className="footer-bullet">
                  <ShieldCheck size={16} className="bullet-icon-green" />
                  <span>ISO 27001 Data Security Certified</span>
                </div>
                <div className="footer-bullet">
                  <Zap size={16} className="bullet-icon-amber" />
                  <span>Real-time server sync via Cloud</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
