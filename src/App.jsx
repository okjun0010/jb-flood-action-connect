import React from 'react';
import { useDemoController } from './state/useDemoController';
import PresenterControlBar from './components/PresenterControlBar';
import OperatorPanel from './components/OperatorPanel';
import MobileSimulator from './components/MobileSimulator';
import ArchitectureView from './components/ArchitectureView';

export default function App() {
  const {
    currentStep,
    isAutoPlaying,
    approvalMode,
    whatsAppOptIn,
    shelterUnavailable,
    mobileSubView,
    activeMainSection,
    mobileTab,
    demoTime,
    setMobileSubView,
    setActiveMainSection,
    setMobileTab,
    goToStep,
    prevStep,
    startScenario,
    showNationalAlert,
    openOperatorReview,
    approveLocalGuidance,
    viewShelterInfo,
    playFullDemo,
    stopAutoPlay,
    resetDemo,
    toggleWhatsAppOptIn,
    toggleShelterUnavailable,
  } = useDemoController();

  return (
    <div className="app-shell">
      <PresenterControlBar
        currentStep={currentStep}
        isAutoPlaying={isAutoPlaying}
        activeMainSection={activeMainSection}
        mobileTab={mobileTab}
        onSelectMainSection={setActiveMainSection}
        onSelectMobileTab={setMobileTab}
        onGoToStep={goToStep}
        onApproveStep={approveLocalGuidance}
        onPlayFullDemo={playFullDemo}
        onStopAutoPlay={stopAutoPlay}
        onResetDemo={resetDemo}
      />

      <main className="main-workspace">
        {activeMainSection === 'architecture' ? (
          <ArchitectureView onBackToDemo={() => setActiveMainSection('demo')} />
        ) : (
          <div
            className={`stage-split-layout ${
              mobileTab === 'phone' ? 'mobile-show-phone' : 'mobile-show-ops'
            }`}
          >
            <div className="stage-left-pane">
              <OperatorPanel
                currentStep={currentStep}
                isAutoPlaying={isAutoPlaying}
                approvalMode={approvalMode}
                whatsAppOptIn={whatsAppOptIn}
                shelterUnavailable={shelterUnavailable}
                demoTime={demoTime}
                onPrevStep={prevStep}
                onStartScenario={startScenario}
                onShowNationalAlert={showNationalAlert}
                onOpenOperatorReview={openOperatorReview}
                onApproveLocalGuidance={approveLocalGuidance}
                onViewShelterInfo={viewShelterInfo}
                onPlayFullDemo={playFullDemo}
                onResetDemo={resetDemo}
                onOpenArchitecture={() => setActiveMainSection('architecture')}
                onToggleWhatsAppOptIn={toggleWhatsAppOptIn}
                onToggleShelterUnavailable={toggleShelterUnavailable}
              />
            </div>

            <div className="stage-right-pane">
              <MobileSimulator
                currentStep={currentStep}
                whatsAppOptIn={whatsAppOptIn}
                shelterUnavailable={shelterUnavailable}
                demoTime={demoTime}
                approvalMode={approvalMode}
                mobileSubView={mobileSubView}
                onSelectSubView={setMobileSubView}
                onStartDemo={startScenario}
                onContinueToReview={openOperatorReview}
                onViewShelters={viewShelterInfo}
                onBackToMessage={() => goToStep(4)}
                onToggleOptIn={toggleWhatsAppOptIn}
                onToggleShelterUnavailable={toggleShelterUnavailable}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
