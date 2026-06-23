import React from 'react';
import { 
  BarChart3, 
  CalendarDays, 
  CheckSquare, 
  Database, 
  FileSpreadsheet, 
  ShieldCheck 
} from 'lucide-react';
import './Features.css';

export default function Features({ onOpenDemo }) {
  const features = [
    {
      icon: <CheckSquare className="feature-icon" size={28} />,
      title: "Attendance Management",
      desc: "Record hourly rolls, flag proxy entries, and send instant WhatsApp/SMS notifications to parents for absentees automatically."
    },
    {
      icon: <FileSpreadsheet className="feature-icon" size={28} />,
      title: "Marks & Results Tracking",
      desc: "Log continuous internal assessments, calculate GPAs, and publish final marks dashboards for students immediately."
    },
    {
      icon: <Database className="feature-icon" size={28} />,
      title: "Student Database Management",
      desc: "Maintain a single comprehensive ledger of student profiles, active courses, fee status, and contact histories."
    },
    {
      icon: <CalendarDays className="feature-icon" size={28} />,
      title: "Academic Record Monitoring",
      desc: "Track semester progression, verify credit completions, and easily manage elective registrations."
    },
    {
      icon: <BarChart3 className="feature-icon" size={28} />,
      title: "Performance Analytics",
      desc: "Identify struggling students early with automatic warning reports, grade distribution charts, and cohort comparisons."
    },
    {
      icon: <ShieldCheck className="feature-icon" size={28} />,
      title: "Secure Data Storage",
      desc: "Protect sensitive university records with role-based dashboard access, encrypted database layers, and complete logs."
    }
  ];

  return (
    <section className="features-section" id="features">
      <div className="section">
        <div className="section-header">
          <span className="section-tag">Powerful Modules</span>
          <h2>Everything You Need to Manage Students</h2>
          <p>Ditch administrative overhead. Empower your administrators, teachers, and students with modules engineered for simplicity.</p>
        </div>

        <div className="grid-3">
          {features.map((feature, index) => (
            <div key={index} className="feature-card card">
              <div className="feature-icon-container">
                {feature.icon}
              </div>
              <h3 className="feature-card-title">{feature.title}</h3>
              <p className="feature-card-desc">{feature.desc}</p>
              
              <button className="feature-card-link" onClick={onOpenDemo}>
                <span>Explore Module</span>
                <span className="arrow">→</span>
              </button>
            </div>
          ))}
        </div>

        <div className="features-cta">
          <p>Want to see these features in action on real student mock data?</p>
          <button className="btn btn-primary" onClick={onOpenDemo}>
            Try The Live Interactive Demo
          </button>
        </div>
      </div>
    </section>
  );
}
