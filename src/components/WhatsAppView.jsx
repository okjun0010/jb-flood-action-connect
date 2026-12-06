import React, { useEffect, useRef } from 'react';
import { WHATSAPP_GUIDANCE_DATA } from '../data/scenarioData';

export default function WhatsAppView({
  whatsAppOptIn,
  demoTime,
  approvalMode,
  mobileSubView,
  onSelectSubView,
  onViewShelters,
  onToggleOptIn,
}) {
  const drawerRef = useRef(null);

  useEffect(() => {
    if (mobileSubView !== 'default' && drawerRef.current) {
      drawerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [mobileSubView]);

  if (!whatsAppOptIn) {
    return (
      <div className="phone-screen phone-screen--optout" data-testid="whatsapp-optout-view">
        <div className="phone-sim-pill">
          WhatsApp-style simulation · Consent Check
        </div>

        <div className="optout-card">
          <div className="optout-status-badge">No Message Sent</div>
          <h3 className="optout-title">{WHATSAPP_GUIDANCE_DATA.optOutStatusTitle}</h3>
          <p className="optout-desc">{WHATSAPP_GUIDANCE_DATA.optOutExplanation}</p>

          <div className="channel-contrast-box">
            <div className="contrast-row">
              <span className="contrast-tag contrast-tag--cbs">MySiren (CBS)</span>
              <span>Received in Step 2 (broadcast to compatible phones, no opt-in)</span>
            </div>
            <div className="contrast-row">
              <span className="contrast-tag contrast-tag--wa">WhatsApp Guidance</span>
              <span>Not sent — requires prior resident opt-in</span>
            </div>
          </div>

          <button
            id="phone-enable-optin-btn"
            type="button"
            className="btn-secondary btn-secondary--compact"
            onClick={onToggleOptIn}
          >
            Simulate Resident Opt-In ON
          </button>
        </div>

        <div className="phone-footnote">
          Simulation only — no real phone numbers or consent records are collected.
        </div>
      </div>
    );
  }

  return (
    <div className="phone-screen phone-screen--wa" data-testid="whatsapp-guidance-view">
      <div className="wa-topbar">
        <div className="wa-avatar" aria-hidden="true">JB</div>
        <div className="wa-topbar-info">
          <div className="wa-channel-name">{WHATSAPP_GUIDANCE_DATA.channelTitle}</div>
          <div className="wa-channel-sub">WhatsApp-style simulation · Opted-in resident</div>
        </div>
      </div>

      <div className="wa-sim-disclaimer-strip">
        {WHATSAPP_GUIDANCE_DATA.simBadge}
      </div>

      <div className="wa-chat-canvas">
        <div className="wa-approval-chip">
          {approvalMode === 'simulated'
            ? 'Operator approval: simulated (auto-demo)'
            : 'Dispatched after local operator review (simulated)'}
        </div>

        <article className="wa-bubble" aria-label="Simulated WhatsApp Local Guidance">
          <div className="wa-bubble-header">{WHATSAPP_GUIDANCE_DATA.headerTitle}</div>

          <p className="wa-bubble-area">{WHATSAPP_GUIDANCE_DATA.areaLine}</p>
          <p className="wa-bubble-text">{WHATSAPP_GUIDANCE_DATA.riskLine}</p>
          <p className="wa-bubble-text">{WHATSAPP_GUIDANCE_DATA.authorityLine}</p>
          <p className="wa-bubble-text">{WHATSAPP_GUIDANCE_DATA.shelterLine}</p>

          <p className="wa-bubble-verified">Last verified: {demoTime}</p>

          <p className="wa-bubble-urgent">{WHATSAPP_GUIDANCE_DATA.emergencyLine}</p>

          <div className="wa-action-stack">
            <button
              id="wa-view-shelter-btn"
              type="button"
              className="wa-action-btn wa-action-btn--primary"
              onClick={onViewShelters}
            >
              View Shelter Information →
            </button>
            <button
              id="wa-safety-guidance-btn"
              type="button"
              className={`wa-action-btn ${mobileSubView === 'safety' ? 'is-active' : ''}`}
              onClick={() =>
                onSelectSubView(mobileSubView === 'safety' ? 'default' : 'safety')
              }
            >
              Safety Guidance
            </button>
            <button
              id="wa-emergency-contact-btn"
              type="button"
              className={`wa-action-btn ${mobileSubView === 'emergency' ? 'is-active' : ''}`}
              onClick={() =>
                onSelectSubView(mobileSubView === 'emergency' ? 'default' : 'emergency')
              }
            >
              Emergency Contact
            </button>
          </div>
        </article>

        {mobileSubView === 'safety' && (
          <section ref={drawerRef} className="wa-drawer-card" aria-label="Simulated Safety Guidance">
            <div className="wa-drawer-header">
              <strong>Local Safety Reminders (Simulated)</strong>
              <button
                type="button"
                className="wa-drawer-close"
                onClick={() => onSelectSubView('default')}
              >
                Close
              </button>
            </div>
            <ul className="wa-drawer-list">
              {WHATSAPP_GUIDANCE_DATA.safetyGuidanceItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {mobileSubView === 'emergency' && (
          <section ref={drawerRef} className="wa-drawer-card" aria-label="Simulated Emergency Contact">
            <div className="wa-drawer-header">
              <strong>Emergency Reference (Simulation Only)</strong>
              <button
                type="button"
                className="wa-drawer-close"
                onClick={() => onSelectSubView('default')}
              >
                Close
              </button>
            </div>
            <div className="wa-contact-list">
              {WHATSAPP_GUIDANCE_DATA.emergencyContacts.map((c, idx) => (
                <div key={idx} className="wa-contact-item">
                  <div className="wa-contact-name">{c.name}</div>
                  <div className="wa-contact-num">{c.number}</div>
                  <div className="wa-contact-note">{c.note}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
