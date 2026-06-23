import React, { useState, useEffect } from 'react';
import {
  X,
  UserCheck,
  Edit3,
  TrendingUp,
  FolderIcon,
  Send,
  AlertCircle,
  CheckCircle,
  Database,
  Plus
} from 'lucide-react';
import './InteractiveDemoModal.css';

export default function InteractiveDemoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState('attendance');
  const [selectedDept, setSelectedDept] = useState('CSE');

  // Local Database State
  const [students, setStudents] = useState([
    { id: 1, roll: "910221104005", name: "Anitha Devi", attendanceToday: "Present", historyAttendance: 90, assessments: [78, 85], parentContact: "+91 94432 10105", fees: "Paid" },
    { id: 2, roll: "910221104012", name: "Dinesh Raja", attendanceToday: "Present", historyAttendance: 85, assessments: [62, 58], parentContact: "+91 98421 20202", fees: "Pending" },
    { id: 3, roll: "910221104021", name: "Ramesh Kumar", attendanceToday: "Present", historyAttendance: 95, assessments: [88, 92], parentContact: "+91 97890 30303", fees: "Paid" },
    { id: 4, roll: "910221104035", name: "Priya Swaminathan", attendanceToday: "Present", historyAttendance: 100, assessments: [94, 96], parentContact: "+91 99520 40404", fees: "Paid" },
    { id: 5, roll: "910221104044", name: "Vijay Raj", attendanceToday: "Absent", historyAttendance: 70, assessments: [45, 52], parentContact: "+91 91234 50505", fees: "Paid" },
  ]);

  const [notifLogs, setNotifLogs] = useState([]);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Auto select first student on directory load
  useEffect(() => {
    if (!selectedStudent && students.length > 0) {
      setSelectedStudent(students[0]);
    }
  }, [students, selectedStudent]);

  // Attendance Handlers
  const handleAttendanceChange = (id) => {
    setStudents(students.map(s => {
      if (s.id === id) {
        const nextStatus = s.attendanceToday === 'Present' ? 'Absent' : 'Present';

        // Dynamically shift history attendance slightly to show live updates
        const diff = nextStatus === 'Present' ? 1 : -1;
        const newHistory = Math.min(100, Math.max(0, s.historyAttendance + diff));

        return {
          ...s,
          attendanceToday: nextStatus,
          historyAttendance: newHistory
        };
      }
      return s;
    }));
  };

  const handleAttendanceSubmit = () => {
    const absentees = students.filter(s => s.attendanceToday === 'Absent');
    const logs = absentees.map(s => `SMS alert queued to parent (${s.parentContact}) of ${s.name} for Absence.`);

    if (logs.length === 0) {
      setNotifLogs(["Roll Call submitted successfully. All students present!"]);
    } else {
      setNotifLogs([`Roll Call submitted. ${logs.length} parents notified.`, ...logs]);
    }

    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  // Marks Handlers
  const handleMarkChange = (studentId, assessmentIndex, value) => {
    const parsedValue = value === '' ? '' : Math.min(100, Math.max(0, parseInt(value) || 0));

    setStudents(students.map(s => {
      if (s.id === studentId) {
        const updatedAssessments = [...s.assessments];
        updatedAssessments[assessmentIndex] = parsedValue;

        const updatedStudent = { ...s, assessments: updatedAssessments };

        // If we currently select this student in Directory, update their details too
        if (selectedStudent && selectedStudent.id === studentId) {
          setSelectedStudent(updatedStudent);
        }

        return updatedStudent;
      }
      return s;
    }));
  };

  const handleSaveMarks = () => {
    setNotifLogs(["Internal assessment grades successfully committed to University database ledger."]);
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  // Calculated Stats
  const totalStudentsCount = students.length;

  const dailyAttendanceCount = students.filter(s => s.attendanceToday === 'Present').length;
  const dailyAttendanceRate = Math.round((dailyAttendanceCount / totalStudentsCount) * 100);

  const overallAttendanceAvg = Math.round(students.reduce((acc, s) => acc + s.historyAttendance, 0) / totalStudentsCount);

  // Compute marks averages
  const getAverageMark = (index) => {
    const totalMarks = students.reduce((acc, s) => {
      const mark = s.assessments[index];
      return acc + (typeof mark === 'number' ? mark : 0);
    }, 0);
    return Math.round(totalMarks / totalStudentsCount);
  };

  const avgAssess1 = getAverageMark(0);
  const avgAssess2 = getAverageMark(1);
  const classGradeAverage = Math.round((avgAssess1 + avgAssess2) / 2);

  // Dynamic Grade distribution count for Analytics bar graph
  const getGradeCategory = (student) => {
    const avg = Math.round(student.assessments.reduce((acc, m) => acc + (typeof m === 'number' ? m : 0), 0) / 2);
    if (avg >= 90) return 'S';
    if (avg >= 80) return 'A';
    if (avg >= 70) return 'B';
    if (avg >= 50) return 'C';
    return 'Fail';
  };

  const gradeCounts = { S: 0, A: 0, B: 0, C: 0, Fail: 0 };
  students.forEach(s => {
    const cat = getGradeCategory(s);
    gradeCounts[cat] = (gradeCounts[cat] || 0) + 1;
  });

  return (
    <div className="demo-modal-overlay">
      <div className="demo-modal-window glass-card">

        {/* Top Header bar */}
        <div className="demo-modal-header">
          <div className="header-meta">
            <div className="meta-icon">
              <Database size={20} />
            </div>
            <div>
              <h3>Campus Management Panel (Mock)</h3>
              <p>Anna University Regional Campus Madurai · Connected Node</p>
            </div>
          </div>

          <div className="header-controls">
            <select
              className="dept-select"
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
            >
              <option value="CSE">B.E. Computer Science Engineering</option>
              <option value="CSE">B.E. Civil Engineering</option>
              <option value="CSE">B.E. Electrical & Elecontronics Engineering</option>
              <option value="ECE">B.E. Electronics & Communication Engineering</option>
              <option value="MECH">B.E. Mechanical Engineering</option>
            </select>

            <button className="close-btn" onClick={onClose} aria-label="Close Demo">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Dashboard Main layout */}
        <div className="demo-modal-body">

          {/* Sidebar */}
          <aside className="demo-sidebar">
            <div className="sidebar-group">
              <span className="sidebar-label">Academic Tasks</span>

              <button
                className={`sidebar-link ${activeTab === 'attendance' ? 'active' : ''}`}
                onClick={() => setActiveTab('attendance')}
              >
                <UserCheck size={18} />
                <span>Attendance Portal</span>
              </button>

              <button
                className={`sidebar-link ${activeTab === 'marks' ? 'active' : ''}`}
                onClick={() => setActiveTab('marks')}
              >
                <Edit3 size={18} />
                <span>Marks Tracker</span>
              </button>
            </div>

            <div className="sidebar-group">
              <span className="sidebar-label">Analysis & Reports</span>

              <button
                className={`sidebar-link ${activeTab === 'analytics' ? 'active' : ''}`}
                onClick={() => setActiveTab('analytics')}
              >
                <TrendingUp size={18} />
                <span>Performance Charts</span>
              </button>

              <button
                className={`sidebar-link ${activeTab === 'directory' ? 'active' : ''}`}
                onClick={() => setActiveTab('directory')}
              >
                <FolderIcon size={18} />
                <span>Student Directory</span>
              </button>
            </div>

            {/* Notification logs panel */}
            <div className="sidebar-logs">
              <span className="logs-label">System Transaction Logs</span>
              <div className="logs-box">
                {notifLogs.length === 0 ? (
                  <span className="no-logs">No recent transactions</span>
                ) : (
                  notifLogs.map((log, idx) => (
                    <div key={idx} className="log-line">
                      <span className="log-bullet"></span>
                      <span className="log-text">{log}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </aside>

          {/* Center Workspace */}
          <main className="demo-content-workspace">
            {showSaveSuccess && (
              <div className="success-toast fade-in">
                <CheckCircle size={16} />
                <span>Transaction logged to Anna University node database.</span>
              </div>
            )}

            {/* TAB: ATTENDANCE */}
            {activeTab === 'attendance' && (
              <div className="tab-pane fade-in">
                <div className="pane-header">
                  <div>
                    <h4>Daily Roll Call Sheet</h4>
                    <p>Log attendance for today's periods. Changes calculate class percentage averages immediately.</p>
                  </div>
                  <div className="pane-summary-badge">
                    <span>Active Attendance: <strong>{dailyAttendanceRate}%</strong></span>
                  </div>
                </div>

                <div className="table-responsive">
                  <table className="demo-table">
                    <thead>
                      <tr>
                        <th>Roll Number</th>
                        <th>Student Name</th>
                        <th style={{ textAlign: 'center' }}>Term Average</th>
                        <th style={{ textAlign: 'center' }}>Today's Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student) => (
                        <tr key={student.id} className={student.attendanceToday === 'Absent' ? 'row-highlight-absent' : ''}>
                          <td className="font-mono">{student.roll}</td>
                          <td className="font-bold">{student.name}</td>
                          <td style={{ textAlign: 'center' }}>
                            <div className="progress-bar-container">
                              <div
                                className="progress-fill"
                                style={{ width: `${student.historyAttendance}%`, backgroundColor: student.historyAttendance >= 75 ? 'var(--accent-color)' : '#EF4444' }}
                              ></div>
                              <span className="progress-label">{student.historyAttendance}%</span>
                            </div>
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <button
                              onClick={() => handleAttendanceChange(student.id)}
                              className={`toggle-attendance-btn ${student.attendanceToday === 'Present' ? 'present' : 'absent'}`}
                            >
                              {student.attendanceToday}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="pane-footer">
                  <div className="footer-tip">
                    <AlertCircle size={14} />
                    <span>Students below 75% attendance will trigger a warning flag for HOD reviews.</span>
                  </div>
                  <button className="btn btn-primary" onClick={handleAttendanceSubmit}>
                    Submit Today's Attendance <Send size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* TAB: MARKS */}
            {activeTab === 'marks' && (
              <div className="tab-pane fade-in">
                <div className="pane-header">
                  <div>
                    <h4>Continuous Internal Assessments (CIA)</h4>
                    <p>Enter marks for Assessment 1 & 2 (Out of 100). Cohorts distribution updates live.</p>
                  </div>
                  <div className="pane-summary-badge">
                    <span>Class Assessment Average: <strong>{classGradeAverage}%</strong></span>
                  </div>
                </div>

                <div className="table-responsive">
                  <table className="demo-table">
                    <thead>
                      <tr>
                        <th>Roll Number</th>
                        <th>Student Name</th>
                        <th style={{ textAlign: 'center' }}>Assessment 1</th>
                        <th style={{ textAlign: 'center' }}>Assessment 2</th>
                        <th style={{ textAlign: 'center' }}>Term Average</th>
                        <th style={{ textAlign: 'center' }}>Projected Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student) => {
                        const sAvg = Math.round((student.assessments[0] + student.assessments[1]) / 2);
                        const grade = getGradeCategory(student);

                        return (
                          <tr key={student.id}>
                            <td className="font-mono">{student.roll}</td>
                            <td className="font-bold">{student.name}</td>
                            <td style={{ textAlign: 'center' }}>
                              <input
                                type="number"
                                className="table-input"
                                value={student.assessments[0]}
                                onChange={(e) => handleMarkChange(student.id, 0, e.target.value)}
                                min="0"
                                max="100"
                              />
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <input
                                type="number"
                                className="table-input"
                                value={student.assessments[1]}
                                onChange={(e) => handleMarkChange(student.id, 1, e.target.value)}
                                min="0"
                                max="100"
                              />
                            </td>
                            <td style={{ textAlign: 'center' }} className="font-mono">
                              <strong>{sAvg}%</strong>
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <span className={`grade-tag grade-${grade.toLowerCase()}`}>
                                {grade === 'Fail' ? 'U (Fail)' : grade}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="pane-footer">
                  <div className="footer-tip">
                    <AlertCircle size={14} />
                    <span>Entering marks below 50 will automatically queue student profiles to the Remedial Class tracking lists.</span>
                  </div>
                  <button className="btn btn-primary" onClick={handleSaveMarks}>
                    Commit Marks Database
                  </button>
                </div>
              </div>
            )}

            {/* TAB: ANALYTICS */}
            {activeTab === 'analytics' && (
              <div className="tab-pane fade-in">
                <div className="pane-header">
                  <div>
                    <h4>Class Performance & Grade Distribution</h4>
                    <p>Real-time analytics synthesized from current Marks Tracker inputs.</p>
                  </div>
                </div>

                <div className="analytics-metrics-grid">
                  <div className="metric-box">
                    <h5>Assessment 1 Avg</h5>
                    <span className="value">{avgAssess1}%</span>
                  </div>
                  <div className="metric-box">
                    <h5>Assessment 2 Avg</h5>
                    <span className="value">{avgAssess2}%</span>
                  </div>
                  <div className="metric-box">
                    <h5>Attendance Avg</h5>
                    <span className="value">{overallAttendanceAvg}%</span>
                  </div>
                </div>

                <div className="chart-wrapper">
                  <h4 className="chart-title">Class Grade Spread (Cohort Counts)</h4>

                  <div className="custom-bar-chart">
                    {/* Grade S */}
                    <div className="chart-bar-group">
                      <div className="bar-label">O Grade(90+)</div>
                      <div className="bar-track">
                        <div
                          className="bar-fill blue"
                          style={{ width: `${(gradeCounts.S / totalStudentsCount) * 100}%` }}
                        ></div>
                      </div>
                      <div className="bar-value">{gradeCounts.S} Students</div>
                    </div>

                    {/* Grade A */}
                    <div className="chart-bar-group">
                      <div className="bar-label">A+ Grade(80+)</div>
                      <div className="bar-track">
                        <div
                          className="bar-fill green"
                          style={{ width: `${(gradeCounts.A / totalStudentsCount) * 100}%` }}
                        ></div>
                      </div>
                      <div className="bar-value">{gradeCounts.A} Students</div>
                    </div>

                    {/* Grade B */}
                    <div className="chart-bar-group">
                      <div className="bar-label">A Grade(70+)</div>
                      <div className="bar-track">
                        <div
                          className="bar-fill amber"
                          style={{ width: `${(gradeCounts.B / totalStudentsCount) * 100}%` }}
                        ></div>
                      </div>
                      <div className="bar-value">{gradeCounts.B} Students</div>
                    </div>

                    {/* Grade C */}
                    <div className="chart-bar-group">
                      <div className="bar-label">B+ Grade(60+)</div>
                      <div className="bar-track">
                        <div
                          className="bar-fill grey"
                          style={{ width: `${(gradeCounts.C / totalStudentsCount) * 100}%` }}
                        ></div>
                      </div>
                      <div className="bar-value">{gradeCounts.C} Students</div>
                    </div>
                     <div className="chart-bar-group">
                      <div className="bar-label">B Grade(50+)</div>
                      <div className="bar-track">
                        <div
                          className="bar-fill grey"
                          style={{ width: `${(gradeCounts.C / totalStudentsCount) * 100}%` }}
                        ></div>
                      </div>
                      <div className="bar-value">{gradeCounts.C} Students</div>
                    </div>
                       <div className="chart-bar-group">
                      <div className="bar-label">C Grade(40+)</div>
                      <div className="bar-track">
                        <div
                          className="bar-fill grey"
                          style={{ width: `${(gradeCounts.C / totalStudentsCount) * 100}%` }}
                        ></div>
                      </div>
                      <div className="bar-value">{gradeCounts.C} Students</div>
                    </div>

                    {/* Grade Fail */}
                    <div className="chart-bar-group">
                      <div className="bar-label">U Grade (Fail)</div>
                      <div className="bar-track">
                        <div
                          className="bar-fill red"
                          style={{ width: `${(gradeCounts.Fail / totalStudentsCount) * 100}%` }}
                        ></div>
                      </div>
                      <div className="bar-value">{gradeCounts.Fail} Students</div>
                    </div>
                  </div>
                </div>

                <div className="pane-footer">
                  <div className="footer-tip">
                    <AlertCircle size={14} />
                    <span>Graphs calculate live. Change values in <strong>Marks Tracker</strong> tab to see bars shift!</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: DIRECTORY */}
            {activeTab === 'directory' && (
              <div className="tab-pane fade-in">
                <div className="pane-header">
                  <div>
                    <h4>Student Information Directory</h4>
                    <p>Database profiles featuring records and contact details.</p>
                  </div>
                </div>

                <div className="directory-split-layout">
                  {/* List of students */}
                  <div className="directory-list">
                    {students.map((student) => (
                      <div
                        key={student.id}
                        className={`directory-item ${selectedStudent && selectedStudent.id === student.id ? 'active' : ''}`}
                        onClick={() => setSelectedStudent(student)}
                      >
                        <div className="dir-avatar">
                          {student.name.charAt(0)}
                        </div>
                        <div className="dir-info">
                          <span className="name">{student.name}</span>
                          <span className="roll">{student.roll}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Detail Panel */}
                  <div className="directory-details-panel">
                    {selectedStudent ? (
                      <div className="details-panel-content fade-in">
                        <div className="panel-profile-header">
                          <div className="large-avatar">
                            {selectedStudent.name.charAt(0)}
                          </div>
                          <div>
                            <h4>{selectedStudent.name}</h4>
                            <p className="roll font-mono">{selectedStudent.roll}</p>
                          </div>
                        </div>

                        <div className="details-attributes-list">
                          <div className="attr-row">
                            <span className="attr-lbl">Enrollment Status:</span>
                            <span className="attr-val badge-active">Active</span>
                          </div>
                          <div className="attr-row">
                            <span className="attr-lbl">Parent SMS Contact:</span>
                            <span className="attr-val font-mono">{selectedStudent.parentContact}</span>
                          </div>
                          <div className="attr-row">
                            <span className="attr-lbl">Term Attendance:</span>
                            <span className={`attr-val font-bold ${selectedStudent.historyAttendance >= 75 ? 'text-green' : 'text-red'}`}>
                              {selectedStudent.historyAttendance}%
                            </span>
                          </div>
                          <div className="attr-row">
                            <span className="attr-lbl">Semester Fee Status:</span>
                            <span className={`attr-val ${selectedStudent.fees === 'Paid' ? 'fee-paid' : 'fee-pending'}`}>
                              {selectedStudent.fees}
                            </span>
                          </div>
                          <div className="attr-row">
                            <span className="attr-lbl">Assessment Average:</span>
                            <span className="attr-val font-mono font-bold">
                              {Math.round((selectedStudent.assessments[0] + selectedStudent.assessments[1]) / 2)}%
                            </span>
                          </div>
                        </div>

                        <div className="panel-actions">
                          <button className="btn btn-secondary w-full" onClick={() => {
                            setNotifLogs([`Fee reminder notification sent manually to ${selectedStudent.parentContact}.`, ...notifLogs]);
                            alert(`Reminder sent to ${selectedStudent.name}'s parent at ${selectedStudent.parentContact}`);
                          }}>
                            Send Fee Reminder
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="no-student-selected">
                        <span>Select a student to view details</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
}
