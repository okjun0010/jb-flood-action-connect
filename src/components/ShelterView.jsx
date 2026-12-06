import React from 'react';
import { SHELTER_DEMO_DATA } from '../data/scenarioData';

export default function ShelterView({
  shelterUnavailable,
  demoTime,
  onBackToMessage,
  onToggleShelterUnavailable,
}) {
  return (
    <div className="phone-screen phone-screen--shelter" data-testid="shelter-info-view">
      <div className="shelter-topbar">
        <button
          id="shelter-back-to-wa-btn"
          type="button"
          className="shelter-back-btn"
          onClick={onBackToMessage}
        >
          ← Guidance
        </button>
        <span className="shelter-topbar-badge">Simulated Shelter Link</span>
      </div>

      <div className="shelter-content">
        <div className="shelter-header-block">
          <div className="shelter-kicker">Proposed MyDIMS / JKM Information Bridge</div>
          <h3 className="shelter-main-title">Local Relief Center Status</h3>
          <p className="shelter-area-tag">Pilot Example: Sungai Chat area (Fictional Data)</p>
        </div>

        {shelterUnavailable ? (
          <div className="shelter-unavailable-box" role="status" data-testid="shelter-unavailable-box">
            <div className="shelter-unavailable-badge">Shelter Data Unavailable</div>
            <p className="shelter-unavailable-text">
              {SHELTER_DEMO_DATA.unavailableMessage}
            </p>
            <button
              id="phone-restore-shelter-data-btn"
              type="button"
              className="btn-secondary btn-secondary--compact"
              onClick={onToggleShelterUnavailable}
            >
              Restore Demo Shelter Data
            </button>
          </div>
        ) : (
          <div className="shelter-list" data-testid="shelter-demo-list">
            {SHELTER_DEMO_DATA.shelters.map((shelter) => (
              <article key={shelter.id} className="shelter-card">
                <div className="shelter-card-top">
                  <h4 className="shelter-name">{shelter.name}</h4>
                  <span
                    className={`shelter-status-pill ${
                      shelter.isOpen ? 'shelter-status-pill--open' : 'shelter-status-pill--closed'
                    }`}
                  >
                    Status: {shelter.status}
                  </span>
                </div>
                {shelter.isOpen && (
                  <div className="shelter-verified-line">Last verified: {demoTime}</div>
                )}
                {!shelter.isOpen && (
                  <div className="shelter-verified-line shelter-verified-line--muted">
                    Checked: {demoTime} · Not open for intake in this demo
                  </div>
                )}
                <p className="shelter-card-note">{shelter.note}</p>
              </article>
            ))}
          </div>
        )}

        <div className="shelter-disclaimer-box">
          <p className="shelter-disclaimer-primary">{SHELTER_DEMO_DATA.bottomDisclaimer}</p>
          <p className="shelter-disclaimer-sub">{SHELTER_DEMO_DATA.noGuaranteeNotice}</p>
        </div>
      </div>
    </div>
  );
}
