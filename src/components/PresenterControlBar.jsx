import React from 'react';
import { PROJECT_META } from '../data/scenarioData';

const STORY_STEPS = [
  { step: 0, id: 'step-btn-0', label: 'Intro' },
  { step: 1, id: 'step-btn-1', label: '1. Risk' },
  { step: 2, id: 'step-btn-2', label: '2. MySiren' },
  { step: 3, id: 'step-btn-3', label: '3. Verify' },
  { step: 4, id: 'step-btn-4', label: '4. WhatsApp' },
  { step: 5, id: 'step-btn-5', label: '5. Shelter' },
];

export default function PresenterControlBar({
  currentStep,
  isAutoPlaying,
  activeMainSection,
  mobileTab,
  onSelectMainSection,
  onSelectMobileTab,
  onGoToStep,
  onApproveStep,
  onPlayFullDemo,
  onStopAutoPlay,
  onResetDemo,
}) {
  return (
    <header className="top-chrome">
      <div className="sim-global-banner" role="status" data-testid="global-simulation-banner">
        <span className="sim-banner-badge">SIMULATION</span>
        <strong className="sim-banner-text">{PROJECT_META.simulationBanner}</strong>
      </div>

      <div className="clean-header-inner">
        <button
          id="brand-home-btn"
          type="button"
          className="brand-home-trigger"
          onClick={onResetDemo}
          title="Return to Intro"
        >
          <span className="brand-mark" aria-hidden="true">JB</span>
          <span className="brand-text-group">
            <span className="brand-name">{PROJECT_META.title}</span>
            <span className="brand-tagline">{PROJECT_META.subtitle}</span>
          </span>
        </button>

        {activeMainSection === 'demo' && (
          <nav className="simple-stepper" aria-label="Demo Steps">
            {STORY_STEPS.map((item) => {
              const isActive = currentStep === item.step;
              const isDone = currentStep > item.step;
              return (
                <button
                  key={item.step}
                  id={item.id}
                  type="button"
                  className={`simple-step-pill ${isActive ? 'is-active' : ''} ${
                    isDone ? 'is-done' : ''
                  }`}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => {
                    if (item.step === 4 && currentStep === 3) {
                      onApproveStep();
                    } else {
                      onGoToStep(item.step);
                    }
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        <div className="header-right-actions">
          <button
            id="nav-tab-architecture"
            type="button"
            className={`btn-mode-switch ${
              activeMainSection === 'architecture' ? 'is-active' : ''
            }`}
            onClick={() =>
              onSelectMainSection(
                activeMainSection === 'architecture' ? 'demo' : 'architecture'
              )
            }
          >
            {activeMainSection === 'architecture' ? '← Back to Demo' : 'Architecture'}
          </button>

          {isAutoPlaying ? (
            <button
              id="pause-auto-demo-btn"
              type="button"
              className="btn-amber-outline"
              onClick={onStopAutoPlay}
            >
              ⏸ Pause
            </button>
          ) : (
            <button
              id="play-full-demo-btn"
              type="button"
              className="btn-secondary btn-secondary--sm"
              onClick={onPlayFullDemo}
            >
              ▶ Play Full Demo
            </button>
          )}

          <button
            id="reset-demo-btn"
            type="button"
            className="btn-reset"
            onClick={onResetDemo}
          >
            ↺ Reset
          </button>
        </div>
      </div>

      {activeMainSection === 'demo' && (
        <div className="mobile-pane-switcher" role="tablist" aria-label="Mobile Screen Switcher">
          <button
            id="mobile-tab-ops"
            type="button"
            role="tab"
            aria-selected={mobileTab !== 'phone'}
            className={`mobile-pane-btn ${mobileTab !== 'phone' ? 'is-active' : ''}`}
            onClick={() => onSelectMobileTab('ops')}
          >
            1. Scenario Explanation
          </button>
          <button
            id="mobile-tab-phone"
            type="button"
            role="tab"
            aria-selected={mobileTab === 'phone'}
            className={`mobile-pane-btn ${mobileTab === 'phone' ? 'is-active' : ''}`}
            onClick={() => onSelectMobileTab('phone')}
          >
            2. Resident Phone
            {(currentStep === 2 || currentStep === 4 || currentStep === 5) && (
              <span className="mobile-pane-badge">View</span>
            )}
          </button>
        </div>
      )}
    </header>
  );
}
