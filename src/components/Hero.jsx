import React, { useState } from 'react';
import { Play, CheckCircle, Users, Percent, Award, ChevronRight } from 'lucide-react';
import './Hero.css';

export default function Hero({ onOpenDemo }) {
  // Simple state for our Hero mini-dashboard widget
  const [students, setStudents] = useState([
    { id: 1, name: 'Ramesh Kumar', attendance: 'Present', rollNo: '910221104021' },
    { id: 2, name: 'Priya Swaminathan', attendance: 'Present', rollNo: '910221104035' },
    { id: 3, name: 'Vijay Raj', attendance: 'Absent', rollNo: '910221104044' },
    { id: 4, name: 'Anitha Devi', attendance: 'Present', rollNo: '910221104005' },
  ]);

  const toggleAttendance = (id) => {
    setStudents(students.map(student => {
      if (student.id === id) {
        return {
          ...student,
          attendance: student.attendance === 'Present' ? 'Absent' : 'Present'
        };
      }
      return student;
    }));
  };

  const presentCount = students.filter(s => s.attendance === 'Present').length;
  const attendanceRate = Math.round((presentCount / students.length) * 100);

  return (
    <section className="hero-section" id="hero">
      <div className="hero-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            <span>Anna University Regional Campus Madurai </span>
          </div>

          <h1 className="hero-title">
            Smart Student <span className="gradient-text">Management</span> for Modern Colleges
          </h1>

          <p className="hero-subtitle">
            Manage attendance, marks, and student data effortlessly — all in one powerful, central platform. Remove academic chaos, bring clarity.
          </p>

          <div className="hero-cta-group">
            <button className="btn btn-primary btn-lg pulse-glow" onClick={onOpenDemo}>
              Get Started <ChevronRight size={18} />
            </button>
            <button className="btn btn-secondary btn-lg" onClick={onOpenDemo}>
              <Play size={16} fill="currentColor" /> Request Demo
            </button>
          </div>

          <div className="hero-trust-metrics">
            <div className="trust-metric">
              <span className="metric-number">99.9%</span>
              <span className="metric-label">Accuracy & Uptime</span>
            </div>
            <div className="trust-metric">
              <span className="metric-number">10x</span>
              <span className="metric-label">Efficiency Gain</span>
            </div>
            <div className="trust-metric">
              <span className="metric-number">100%</span>
              <span className="metric-label">Indian Workflow Aligned</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="dashboard-widget-container">
            {/* Interactive Mock Dashboard */}
            <div className="dashboard-header">
              <div className="header-status">
                <span className="status-indicator"></span>
                <span className="status-text">BE - CSE 3    rd </span>
              </div>
              <div className="header-actions">
                <span className="date-tag">June 2026</span>
              </div>
            </div>

            {/* Widget Stats */}
            <div className="widget-stats-grid">
              <div className="widget-stat">
                <div className="stat-icon-wrapper blue">
                  <Users size={18} />
                </div>
                <div>
                  <div className="stat-val">{students.length}</div>
                  <div className="stat-lbl">Registered Students</div>
                </div>
              </div>
              <div className="widget-stat">
                <div className="stat-icon-wrapper green">
                  <Percent size={18} />
                </div>
                <div>
                  <div className="stat-val">{attendanceRate}%</div>
                  <div className="stat-lbl">Today's Attendance</div>
                </div>
              </div>
              <div className="widget-stat">
                <div className="stat-icon-wrapper amber">
                  <Award size={18} />
                </div>
                <div>
                  <div className="stat-val">84%</div>
                  <div className="stat-lbl">Class Avg Mark</div>
                </div>
              </div>
            </div>

            {/* Interactive Section */}
            <div className="widget-interactive-section">
              <div className="interactive-title">
                <h4>Today's Roll Call Sheet</h4>
                <span className="tip-badge">Click attendance badge to toggle</span>
              </div>

              <div className="student-rows">
                {students.map((student) => (
                  <div key={student.id} className="student-row">
                    <div className="student-info">
                      <div className="student-avatar">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <div className="student-name">{student.name}</div>
                        <div className="student-roll">{student.rollNo}</div>
                      </div>
                    </div>

                    <button 
                      onClick={() => toggleAttendance(student.id)}
                      className={`attendance-badge ${student.attendance === 'Present' ? 'present' : 'absent'}`}
                    >
                      {student.attendance === 'Present' ? 'Present' : 'Absent'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="widget-footer">
              <span>Automatic parent notifications triggered on submit</span>
              <button className="widget-submit-btn" onClick={onOpenDemo}>
                Submit Attendance
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
