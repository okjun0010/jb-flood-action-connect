import React from 'react';
import NationalAlertView from './NationalAlertView';
import WhatsAppView from './WhatsAppView';
import ShelterView from './ShelterView';

const PHONE_STAGE_STATUS = [
  { label: 'Standby · Ready for Demo', tone: 'neutral' },
  { label: 'No Alert Yet (Monitoring)', tone: 'neutral' },
  { label: 'National CBS Alert Received', tone: 'amber' },
  { label: 'Waiting for Local Follow-up', tone: 'neutral' },
  { label: 'WhatsApp Guidance Step', tone: 'teal' },
  { label: 'Checking Shelter Status', tone: 'teal' },
];

export default function MobileSimulator({
  currentStep,
  whatsAppOptIn,
  shelterUnavailable,
  demoTime,
  approvalMode,
  mobileSubView,
  onSelectSubView,
  onStartDemo,
  onContinueToReview,
  onViewShelters,
  onBackToMessage,
  onToggleOptIn,
  onToggleShelterUnavailable,
}) {
  const statusInfo = PHONE_STAGE_STATUS[currentStep] || PHONE_STAGE_STATUS[0];

  const renderScreen = () => {
    if (currentStep === 0 || currentStep === 1) {
      return (
        <div className="phone-screen phone-screen--idle" data-testid={`phone-step-${currentStep}`}>
          <div className="phone-sim-pill">Simulated Resident Phone</div>
          <div className="phone-idle-hero">
            <div className="phone-idle-clock">{demoTime.replace(' (Demo Time)', '')}</div>
            <div className="phone-idle-location">Sungai Chat area · Johor Bahru</div>
            <div className="phone-idle-card">
              <div className="phone-idle-row">
                <span>MySiren (CBS)</span>
                <strong className="status-dot--teal">Compatible Phone</strong>
              </div>
              <div className="phone-idle-row">
                <span>WhatsApp Guidance</span>
                <strong className={whatsAppOptIn ? 'status-dot--green' : 'status-dot--muted'}>
                  {whatsAppOptIn ? 'Opted In' : 'Not Opted In'}
                </strong>
              </div>
            </div>
            {currentStep === 0 ? (
              <button
                id="phone-start-demo-btn"
                type="button"
                className="btn-primary btn-primary--full"
                onClick={onStartDemo}
              >
                Start Demo →
              </button>
            ) : (
              <p className="phone-idle-hint">
                Monitoring heavy rainfall + high tide. No alert has reached the resident&rsquo;s phone yet.
              </p>
            )}
          </div>
          <div className="phone-footnote">SIMULATION ONLY — No real alerts sent</div>
        </div>
      );
    }

    if (currentStep === 2) {
      return (
        <NationalAlertView
          demoTime={demoTime}
          onContinueToReview={onContinueToReview}
        />
      );
    }

    if (currentStep === 3) {
      return (
        <div className="phone-screen phone-screen--waiting" data-testid="phone-step-3">
          <div className="phone-sim-pill">Simulated Resident Phone</div>
          <div className="phone-recent-cbs-banner">
            <div className="recent-cbs-tag">Step 2 Alert Received (Simulated CBS)</div>
            <div>Flood warning for the Sungai Chat area. Follow instructions from the relevant authorities.</div>
          </div>

          <div className="phone-waiting-card">
            <span className="waiting-indicator-label">Waiting for Local Details</span>
            <h3 className="phone-standby-title">Where should I go?</h3>
            <p className="phone-standby-desc">
              Local operator is reviewing area conditions and shelter status before sending WhatsApp guidance.
            </p>
          </div>

          <div className="phone-footnote">
            Click &ldquo;Approve Local Guidance&rdquo; on the left panel.
          </div>
        </div>
      );
    }

    if (currentStep === 4) {
      return (
        <WhatsAppView
          whatsAppOptIn={whatsAppOptIn}
          demoTime={demoTime}
          approvalMode={approvalMode}
          mobileSubView={mobileSubView}
          onSelectSubView={onSelectSubView}
          onViewShelters={onViewShelters}
          onToggleOptIn={onToggleOptIn}
        />
      );
    }

    return (
      <div className="phone-step5-wrapper">
        {!whatsAppOptIn && (
          <div className="phone-optout-inline-banner">
            WhatsApp Opt-in is OFF (previewing shelter screen for demo):
          </div>
        )}
        <ShelterView
          shelterUnavailable={shelterUnavailable}
          demoTime={demoTime}
          onBackToMessage={onBackToMessage}
          onToggleShelterUnavailable={onToggleShelterUnavailable}
        />
      </div>
    );
  };

  return (
    <aside className="mobile-simulator-column" aria-label="Virtual Resident Mobile Screen">
      <div className="mobile-status-caption">
        <span className="mobile-caption-title">Resident&rsquo;s Phone</span>
        <span className={`phone-stage-badge phone-stage-badge--${statusInfo.tone}`}>
          {statusInfo.label}
        </span>
      </div>

      <div
        className={`phone-device-frame ${
          statusInfo.tone === 'amber'
            ? 'phone-device-frame--amber'
            : statusInfo.tone === 'teal'
            ? 'phone-device-frame--teal'
            : ''
        }`}
      >
        <div className="phone-hardware-topbar" aria-hidden="true">
          <span>MY-SIM (Demo)</span>
          <span className="phone-notch" />
          <span>5G · 94%</span>
        </div>

        <div className="phone-viewport">{renderScreen()}</div>

        <div className="phone-hardware-homebar" aria-hidden="true">
          <span />
        </div>
      </div>
    </aside>
  );
}
