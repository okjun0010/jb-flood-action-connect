import { useState, useEffect, useCallback } from 'react';

const AUTO_PLAY_INTERVAL_MS = 3400;

function formatDemoTime() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm} (Demo Time)`;
}

export function useDemoController() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [approvalMode, setApprovalMode] = useState('pending'); // 'pending' | 'manual' | 'simulated'
  const [whatsAppOptIn, setWhatsAppOptIn] = useState(true);
  const [shelterUnavailable, setShelterUnavailable] = useState(false);
  const [mobileSubView, setMobileSubView] = useState('default'); // 'default' | 'safety' | 'emergency'
  const [activeMainSection, setActiveMainSection] = useState('demo'); // 'demo' | 'architecture'
  const [mobileTab, setMobileTab] = useState('ops'); // 'ops' | 'phone' (narrow screens)
  const [demoTime, setDemoTime] = useState(() => formatDemoTime());

  useEffect(() => {
    if (!isAutoPlaying) return undefined;

    const timer = window.setTimeout(() => {
      setCurrentStep((prev) => {
        if (prev >= 5) {
          setIsAutoPlaying(false);
          return 5;
        }
        const next = prev + 1;
        if (next === 3 || next === 4) {
          setApprovalMode('simulated');
        }
        setMobileSubView('default');
        setMobileTab(next === 2 || next === 4 || next === 5 ? 'phone' : 'ops');
        return next;
      });
    }, AUTO_PLAY_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [isAutoPlaying, currentStep]);

  const goToStep = useCallback(
    (step, options = {}) => {
      const clamped = Math.max(0, Math.min(5, step));
      if (!options.keepAutoPlay) {
        setIsAutoPlaying(false);
      }
      setMobileSubView('default');
      setDemoTime(formatDemoTime());

      if (clamped < 3) {
        setApprovalMode('pending');
      } else if (clamped >= 4 && options.manualApprove) {
        setApprovalMode('manual');
      } else if (clamped >= 4 && approvalMode === 'pending') {
        setApprovalMode('simulated');
      }

      setCurrentStep(clamped);
      setActiveMainSection('demo');

      if (options.syncMobileViewport !== false) {
        setMobileTab(clamped === 2 || clamped === 4 || clamped === 5 ? 'phone' : 'ops');
      }
    },
    [approvalMode]
  );

  const nextStep = useCallback(() => {
    if (currentStep === 3) {
      goToStep(4, { manualApprove: true });
    } else if (currentStep < 5) {
      goToStep(currentStep + 1);
    }
  }, [currentStep, goToStep]);

  const prevStep = useCallback(() => {
    if (currentStep > 0) {
      goToStep(currentStep - 1);
    }
  }, [currentStep, goToStep]);

  // Keyboard arrow support for classroom presentation clickers (← / →)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeMainSection !== 'demo') return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextStep();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevStep();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeMainSection, nextStep, prevStep]);

  const playFullDemo = useCallback(() => {
    setDemoTime(formatDemoTime());
    setMobileSubView('default');
    setApprovalMode('simulated');
    setActiveMainSection('demo');
    setCurrentStep(1);
    setMobileTab('ops');
    setIsAutoPlaying(true);
  }, []);

  const stopAutoPlay = useCallback(() => {
    setIsAutoPlaying(false);
  }, []);

  const resetDemo = useCallback(() => {
    setIsAutoPlaying(false);
    setCurrentStep(0);
    setApprovalMode('pending');
    setMobileSubView('default');
    setDemoTime(formatDemoTime());
    setActiveMainSection('demo');
    setMobileTab('ops');
  }, []);

  return {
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
    nextStep,
    prevStep,
    startScenario: () => goToStep(1),
    showNationalAlert: () => goToStep(2),
    openOperatorReview: () => goToStep(3),
    approveLocalGuidance: () => goToStep(4, { manualApprove: true }),
    viewShelterInfo: () => goToStep(5),
    playFullDemo,
    stopAutoPlay,
    resetDemo,
    toggleWhatsAppOptIn: () => {
      setWhatsAppOptIn((p) => !p);
      setMobileSubView('default');
    },
    toggleShelterUnavailable: () => setShelterUnavailable((p) => !p),
  };
}
