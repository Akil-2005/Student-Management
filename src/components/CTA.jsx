import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import './CTA.css';

export default function CTA({ onOpenDemo }) {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <div className="cta-shapes">
          <div className="cta-shape cta-shape-1"></div>
          <div className="cta-shape cta-shape-2"></div>
        </div>

        <div className="cta-content">
          <div className="cta-badge">
            <Sparkles size={14} className="cta-badge-icon" />
            <span>Digitalize Today</span>
          </div>

          <h2 className="cta-title">Ready to Transform Your College Management?</h2>
          <p className="cta-subtext">
            Join institutions moving towards smarter academic management. Eliminate administration overhead, reduce errors, and bring transparency to your academic records.
          </p>

          <div className="cta-buttons">
            <button className="btn btn-primary btn-cta-white" onClick={onOpenDemo}>
              Start Free Trial <ArrowRight size={18} />
            </button>
            <button className="btn btn-secondary btn-cta-transparent" onClick={onOpenDemo}>
              Book a Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
