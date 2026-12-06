import React from 'react';
import {
  PROJECT_META,
  MONITORING_SCENARIO,
  NATIONAL_ALERT_DATA,
  WHATSAPP_GUIDANCE_DATA,
  SHELTER_DEMO_DATA,
} from '../data/scenarioData';

const FLOW_WORDS = ['Monitor', 'Warn', 'Verify', 'Guide', 'Respond'];

export default function OperatorPanel({
  currentStep,
  isAutoPlaying,
  approvalMode,
  whatsAppOptIn,
  shelterUnavailable,
  demoTime,
  onPrevStep,
  onStartScenario,
  onShowNationalAlert,
  onOpenOperatorReview,
  onApproveLocalGuidance,
  onViewShelterInfo,
  onPlayFullDemo,
  onResetDemo,
  onOpenArchitecture,
  onToggleWhatsAppOptIn,
  onToggleShelterUnavailable,
}) {
  if (currentStep === 0) {
    return (
      <section className="stage-card" data-testid="ops-step-0">
        <div className="stage-card-body">
          <span className="step-eyebrow">FINAL PRESENTATION DEMO · SIMULATION PROTOTYPE</span>
          <h1 className="stage-headline stage-headline--xl">{PROJECT_META.title}</h1>
          <p className="stage-subtitle">{PROJECT_META.heroDescription}</p>

          <div className="clean-flow-row" aria-label="Monitor, Warn, Verify, Guide, Respond">
            {FLOW_WORDS.map((word, idx) => (
              <React.Fragment key={word}>
                <div className="clean-flow-chip">
                  <span className="clean-flow-num">{idx + 1}</span>
                  <strong>{word}</strong>
                </div>
                {idx < FLOW_WORDS.length - 1 && (
                  <span className="clean-flow-arrow" aria-hidden="true">→</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <p className="stage-lead-text">
            Instead of building a new national warning system, we connect{' '}
            <strong>existing flood monitoring (SAIFON)</strong> and{' '}
            <strong>national alerts (MySiren)</strong> to practical{' '}
            <strong>WhatsApp local guidance &amp; shelter status</strong> for residents.
          </p>
        </div>

        <div className="stage-card-footer">
          <div className="footer-cta-group">
            <button
              id="hero-start-demo-btn"
              type="button"
              className="btn-primary btn-primary--xl"
              onClick={onStartScenario}
            >
              Start Demo →
            </button>
            <button
              id="hero-play-full-demo-btn"
              type="button"
              className="btn-secondary"
              onClick={onPlayFullDemo}
            >
              ▶ Auto Play All Steps
            </button>
          </div>
          <span className="keyboard-hint">Tip: Press → arrow key to step through</span>
        </div>
      </section>
    );
  }

  if (currentStep === 1) {
    return (
      <section className="stage-card" data-testid="ops-step-1">
        <div className="stage-card-body">
          <div className="stage-top-row">
            <span className="step-eyebrow">STEP 1 OF 5 · MONITOR</span>
            <span className="badge badge--danger">{MONITORING_SCENARIO.status}</span>
          </div>

          <h2 className="stage-headline">Heavy Rainfall + High Tide Expected</h2>
          <p className="stage-area-line">
            Pilot Candidate Area: <strong>{MONITORING_SCENARIO.area}</strong>{' '}
            <span className="inline-muted">(Fictional scenario)</span>
          </p>

          <div className="three-stat-grid">
            <div className="stat-box">
              <span className="stat-label">SAIFON</span>
              <strong className="stat-val stat-val--amber">Heavy rainfall</strong>
            </div>
            <div className="stat-box">
              <span className="stat-label">River level</span>
              <strong className="stat-val stat-val--amber">Rising</strong>
            </div>
            <div className="stat-box">
              <span className="stat-label">Tide</span>
              <strong className="stat-val stat-val--amber">High tide expected</strong>
            </div>
          </div>

          <div className="key-message-box key-message-box--amber">
            &ldquo;{MONITORING_SCENARIO.explanation}&rdquo;
          </div>

          <p className="stage-footnote">
            Note: Temporary high tide slowing river discharge (distinct from long-term sea-level rise). Fictional values — no real forecast or validated threshold used. SAIFON–JBIOCC feed is a <strong>Proposed integration</strong>.
          </p>
        </div>

        <div className="stage-card-footer">
          <button type="button" className="btn-back" onClick={onPrevStep}>
            ← Back
          </button>
          <button
            id="step1-show-national-alert-btn"
            type="button"
            className="btn-primary btn-primary--xl"
            onClick={onShowNationalAlert}
          >
            Next: Show National Alert (MySiren) →
          </button>
        </div>
      </section>
    );
  }

  if (currentStep === 2) {
    return (
      <section className="stage-card" data-testid="ops-step-2">
        <div className="stage-card-body">
          <div className="stage-top-row">
            <span className="step-eyebrow">STEP 2 OF 5 · WARN</span>
            <span className="badge badge--navy">Existing National Channel</span>
          </div>

          <h2 className="stage-headline">MySiren Sends Urgent National Warning</h2>
          <p className="look-right-cue">
            👉 Look at the <strong>Resident&rsquo;s Phone</strong> on the right: a Cell Broadcast (CBS) alert appears immediately.
          </p>

          <div className="key-message-box key-message-box--navy">
            &ldquo;{NATIONAL_ALERT_DATA.opsExplanation}&rdquo;
          </div>

          <div className="two-point-comparison">
            <div className="point-item">
              <strong>✓ Separate National System</strong>
              <p>Our service does <strong>not</strong> control or trigger MySiren (CBS). Direct MBJB access is not assumed.</p>
            </div>
            <div className="point-item point-item--highlight">
              <strong>? What Residents Still Need</strong>
              <p>The national alert is brief — residents still need <strong>local guidance &amp; open shelter status</strong>.</p>
            </div>
          </div>
        </div>

        <div className="stage-card-footer">
          <button type="button" className="btn-back" onClick={onPrevStep}>
            ← Back
          </button>
          <button
            id="step2-open-operator-review-btn"
            type="button"
            className="btn-primary btn-primary--xl"
            onClick={onOpenOperatorReview}
          >
            Next: Local Operator Check →
          </button>
        </div>
      </section>
    );
  }

  if (currentStep === 3) {
    return (
      <section className="stage-card" data-testid="ops-step-3">
        <div className="stage-card-body">
          <div className="stage-top-row">
            <span className="step-eyebrow">STEP 3 OF 5 · VERIFY</span>
            <span className="badge badge--proposed">Proposed workflow · JBIOCC candidate</span>
          </div>

          <h2 className="stage-headline">Local Operator Verifies Guidance</h2>

          {(isAutoPlaying || approvalMode === 'simulated') && (
            <div className="sim-approval-notice" data-testid="simulated-approval-banner">
              <strong>Operator approval: simulated</strong> (Auto-demo mode)
            </div>
          )}

          <dl className="clean-check-table">
            <div className="check-row">
              <dt>Affected area</dt>
              <dd>Sungai Chat area (Pilot candidate)</dd>
            </div>
            <div className="check-row">
              <dt>Warning status</dt>
              <dd>Simulated MySiren flood warning observed</dd>
            </div>
            <div className="check-row">
              <dt>Rainfall &amp; tide</dt>
              <dd>Heavy rainfall (SAIFON) + High tide expected</dd>
            </div>
            <div className="check-row">
              <dt>Shelter information</dt>
              <dd>
                {shelterUnavailable
                  ? 'Shelter status unavailable (Fallback notice)'
                  : 'Shelter A: Open · Shelter B: Closed (Demo data)'}
              </dd>
            </div>
            <div className="check-row">
              <dt>Last verified time</dt>
              <dd className="mono-text">{demoTime}</dd>
            </div>
          </dl>

          <p className="stage-footnote">
            Proposed human-in-the-loop check by JBIOCC or relevant local agency (not an existing established SOP).
          </p>
        </div>

        <div className="stage-card-footer">
          <button type="button" className="btn-back" onClick={onPrevStep}>
            ← Back
          </button>
          <button
            id="step3-approve-guidance-btn"
            type="button"
            className="btn-primary btn-primary--xl btn-primary--approve"
            onClick={onApproveLocalGuidance}
          >
            Approve Local Guidance →
          </button>
        </div>
      </section>
    );
  }

  if (currentStep === 4) {
    return (
      <section className="stage-card" data-testid="ops-step-4">
        <div className="stage-card-body">
          <div className="stage-top-row">
            <span className="step-eyebrow">STEP 4 OF 5 · GUIDE</span>
            <span className="badge badge--proposed">Proposed WhatsApp Channel</span>
          </div>

          <h2 className="stage-headline">WhatsApp Local Guidance Sent</h2>

          <div className="inline-switch-box">
            <div>
              <div className="switch-box-title">Compare Resident Consent (Opt-in)</div>
              <div className="switch-box-sub">
                MySiren broadcasts to all compatible phones; WhatsApp requires prior opt-in.
              </div>
            </div>
            <button
              id="toggle-whatsapp-optin-btn"
              type="button"
              role="switch"
              aria-checked={whatsAppOptIn}
              className={`big-toggle-btn ${whatsAppOptIn ? 'is-on' : 'is-off'}`}
              onClick={onToggleWhatsAppOptIn}
            >
              WhatsApp Opt-in: <strong>{whatsAppOptIn ? 'ON' : 'OFF'}</strong>
            </button>
          </div>

          {whatsAppOptIn ? (
            <div className="key-message-box key-message-box--teal">
              👉 <strong>Message delivered on phone:</strong> Resident sees local drainage risk, safety tips, and a <strong>View Shelter Information</strong> button ({approvalMode === 'simulated' ? 'Operator approval: simulated' : `Verified ${demoTime}`}).
            </div>
          ) : (
            <div className="key-message-box key-message-box--amber">
              <strong>{WHATSAPP_GUIDANCE_DATA.optOutStatusTitle}</strong> — No WhatsApp message is sent, though the resident still received the Step 2 MySiren CBS alert.
            </div>
          )}
        </div>

        <div className="stage-card-footer">
          <button type="button" className="btn-back" onClick={onPrevStep}>
            ← Back
          </button>
          <button
            id="step4-view-shelter-btn"
            type="button"
            className="btn-primary btn-primary--xl"
            onClick={onViewShelterInfo}
          >
            Next: View Shelter Information →
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="stage-card" data-testid="ops-step-5">
      <div className="stage-card-body">
        <div className="stage-top-row">
          <span className="step-eyebrow">STEP 5 OF 5 · RESPOND</span>
          <span className="badge badge--proposed">Proposed MyDIMS / JKM Link</span>
        </div>

        <h2 className="stage-headline">Resident Checks Open Shelters</h2>
        <p className="stage-lead-text">
          Connects existing <strong>MyDIMS / JKM</strong> relief center status inside WhatsApp so residents can check which center is open before moving — without creating a duplicate shelter database.
        </p>

        <div className="inline-switch-box">
          <div>
            <div className="switch-box-title">Test Unconfirmed Shelter Data</div>
            <div className="switch-box-sub">
              If official status is unavailable, no shelter names are guessed.
            </div>
          </div>
          <button
            id="toggle-shelter-unavailable-btn"
            type="button"
            role="switch"
            aria-checked={shelterUnavailable}
            className={`big-toggle-btn ${shelterUnavailable ? 'is-off' : 'is-on'}`}
            onClick={onToggleShelterUnavailable}
          >
            Shelter Data: <strong>{shelterUnavailable ? 'Unavailable' : 'Available'}</strong>
          </button>
        </div>

        <p className="stage-footnote">
          &ldquo;{SHELTER_DEMO_DATA.bottomDisclaimer}&rdquo; (No real addresses, coordinates, or route safety guarantees.)
        </p>
      </div>

      <div className="stage-card-footer">
        <button type="button" className="btn-back" onClick={onPrevStep}>
          ← Back
        </button>
        <div className="footer-cta-group">
          <button
            id="step5-view-arch-btn"
            type="button"
            className="btn-secondary"
            onClick={onOpenArchitecture}
          >
            View System Architecture
          </button>
          <button
            id="step5-reset-demo-btn"
            type="button"
            className="btn-primary"
            onClick={onResetDemo}
          >
            ↺ Restart Demo
          </button>
        </div>
      </div>
    </section>
  );
}
