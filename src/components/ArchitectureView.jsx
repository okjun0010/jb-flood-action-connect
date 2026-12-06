import React from 'react';

export default function ArchitectureView({ onBackToDemo }) {
  return (
    <section className="arch-simple-card" aria-label="System Architecture" data-testid="architecture-view">
      <div className="arch-simple-top">
        <div>
          <span className="step-eyebrow">SYSTEM ARCHITECTURE</span>
          <h2 className="stage-headline">How Existing Systems Connect to Local Action</h2>
        </div>
        {onBackToDemo && (
          <button
            id="arch-back-to-demo-btn"
            type="button"
            className="btn-primary"
            onClick={onBackToDemo}
          >
            ← Back to Demo
          </button>
        )}
      </div>

      <div className="arch-simple-flow">
        {/* ROW 1: EXISTING DATA */}
        <div className="arch-row-box">
          <div className="arch-row-label">1. Existing Data &amp; Systems</div>
          <div className="arch-pill-grid">
            <div className="arch-node">
              <strong>SAIFON / JPS / METMalaysia</strong>
              <span>Rainfall, river level, CCTV &amp; weather</span>
            </div>
            <div className="arch-node">
              <strong>Tide Information</strong>
              <span>High tide slowing coastal drainage</span>
            </div>
            <div className="arch-node">
              <strong>JKM / MyDIMS</strong>
              <span>Existing official shelter status</span>
            </div>
          </div>
        </div>

        <div className="arch-down-arrow">
          ↓ <span className="badge badge--proposed">Proposed / subject to agency agreement</span>
        </div>

        {/* ROW 2: SEPARATE MYSIREN vs PROPOSED LOCAL COORDINATION */}
        <div className="arch-split-middle">
          <div className="arch-mysiren-box">
            <span className="badge badge--navy">Separate National Workflow</span>
            <h3>MySiren (National CBS)</h3>
            <p>
              Operated by authorized national agencies. <strong>Our app does NOT trigger or control MySiren.</strong>
            </p>
          </div>

          <div className="arch-coord-simple">
            <div className="arch-row-label">
              2. Proposed Local Coordination <span className="inline-muted">(Candidate: JBIOCC)</span>
            </div>
            <div className="arch-three-steps">
              <span><strong>① Area matching</strong> (e.g., Sungai Chat)</span>
              <span>→</span>
              <span><strong>② Info verification</strong> (Warning + shelters)</span>
              <span>→</span>
              <span><strong>③ Operator approval</strong></span>
            </div>
          </div>
        </div>

        <div className="arch-down-arrow">↓ Complementary Channels</div>

        {/* ROW 3: COMMUNICATION & ACTION */}
        <div className="arch-row-box arch-row-box--highlight">
          <div className="arch-row-label">3. Communication &amp; Resident Action</div>
          <div className="arch-pill-grid">
            <div className="arch-node">
              <strong>MySiren (Existing Channel)</strong>
              <span>Immediate CBS warning to compatible phones (no opt-in)</span>
            </div>
            <div className="arch-node arch-node--teal">
              <strong>WhatsApp (Proposed Channel)</strong>
              <span>Local guidance &amp; shelter link for <strong>opted-in</strong> residents</span>
            </div>
            <div className="arch-node">
              <strong>Residents</strong>
              <span>Warning + safety guidance + verified shelter info</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
