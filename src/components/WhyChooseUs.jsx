import React from 'react';
import { Check, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import './WhyChooseUs.css';

export default function WhyChooseUs({ onOpenDemo }) {
  const points = [
    {
      title: "Saves Time & Reduces Manual Work",
      desc: "Autogenerate attendance reports, grade sheets, and notifications. Eliminates spreadsheets and double data-entry entirely."
    },
    {
      title: "Accurate and Real-time Data",
      desc: "Updates propagate across all dashboards instantly. No sync delays between teachers, HOD offices, and student views."
    },
    {
      title: "Easy for Both Staff & Students",
      desc: "Designed to run seamlessly on mobile phones and tablets. Clean layouts require zero technical onboarding."
    },
    {
      title: "Scalable for Growing Institutions",
      desc: "Built on modern cloud architecture. Ready to accommodate new departments, sections, and thousands of records."
    },
    {
      title: "Secure and Reliable",
      desc: "Robust role permissions verify who can see and modify grades. Includes automatic encrypted cloud backups."
    }
  ];

  return (
    <section className="why-us-section" id="why-us">
      <div className="section">
        <div className="grid-2">
          
          <div className="why-us-content">
            <span className="section-tag">Competitive Edge</span>
            <h2 className="why-us-title">Why Colleges Trust Our System</h2>
            <p className="why-us-subtitle">
              Unlike complex, legacy university ERP software, EduSmart is streamlined, modern, and works exactly how college administrators and staff expect.
            </p>

            <div className="points-container">
              {points.map((p, i) => (
                <div key={i} className="point-item">
                  <div className="point-icon-wrapper">
                    <Check className="point-icon" size={18} />
                  </div>
                  <div>
                    <h4 className="point-title">{p.title}</h4>
                    <p className="point-desc">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="why-us-visual">
            <div className="comparison-card">
              <div className="comparison-header">
                <h3>How We Compare</h3>
                <p>Modern SaaS vs. Traditional ERP Systems</p>
              </div>

              <div className="comparison-table">
                <div className="comparison-row table-header">
                  <div className="col-feature">Feature</div>
                  <div className="col-legacy">Legacy ERPs</div>
                  <div className="col-edusmart">EduSmart</div>
                </div>

                <div className="comparison-row">
                  <div className="col-feature">Setup Time</div>
                  <div className="col-legacy text-red">Months of config</div>
                  <div className="col-edusmart text-green font-bold">1 Day Launch</div>
                </div>

                <div className="comparison-row">
                  <div className="col-feature">Mobile Access</div>
                  <div className="col-legacy text-red">Desktop-only/Clunky</div>
                  <div className="col-edusmart text-green font-bold">Full Mobile Sync</div>
                </div>

                <div className="comparison-row">
                  <div className="col-feature">UI Complexity</div>
                  <div className="col-legacy text-red">Complex menus</div>
                  <div className="col-edusmart text-green font-bold">1-Click Actions</div>
                </div>

                <div className="comparison-row">
                  <div className="col-feature">Support Fees</div>
                  <div className="col-legacy text-red">Expensive contracts</div>
                  <div className="col-edusmart text-green font-bold">Included / Low cost</div>
                </div>

                <div className="comparison-row">
                  <div className="col-feature">Parent Alerts</div>
                  <div className="col-legacy text-red">Manual / None</div>
                  <div className="col-edusmart text-green font-bold">Automated SMS</div>
                </div>
              </div>

              <div className="comparison-footer">
                <button className="btn btn-secondary w-full" onClick={onOpenDemo}>
                  See the difference yourself <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
