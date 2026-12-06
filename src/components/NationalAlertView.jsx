import React from 'react';
import { NATIONAL_ALERT_DATA } from '../data/scenarioData';

export default function NationalAlertView({ demoTime, onContinueToReview }) {
  return (
    <div className="phone-screen phone-screen--cbs" data-testid="national-alert-view">
      <div className="phone-sim-pill phone-sim-pill--cbs">
        MySiren simulation · Browser mockup only
      </div>

      <div className="cbs-lockscreen-time">
        <span className="cbs-clock">{demoTime.replace(' (Demo Time)', '')}</span>
        <span className="cbs-date">Cell Broadcast Simulation View</span>
      </div>

      <article className="cbs-alert-dialog" role="region" aria-label="Simulated National Alert">
        <div className="cbs-alert-header">
          <span className="cbs-warning-triangle" aria-hidden="true">!</span>
          <div>
            <div className="cbs-alert-kicker">MySiren Channel Concept (CBS)</div>
            <h3 className="cbs-alert-title">{NATIONAL_ALERT_DATA.headerBadge}</h3>
          </div>
        </div>

        <div className="cbs-alert-body">
          {NATIONAL_ALERT_DATA.bodyLines.map((line, idx) => (
            <p key={idx} className="cbs-alert-line">
              {line}
            </p>
          ))}
        </div>

        <div className="cbs-alert-meta">
          <span>Channel: Compatible Handset Broadcast (No opt-in required)</span>
          <span>Time: {demoTime}</span>
        </div>

        <button
          id="phone-ack-national-alert-btn"
          type="button"
          className="cbs-dismiss-btn"
          onClick={onContinueToReview}
        >
          OK (Simulated Handset View) → Operator Check
        </button>
      </article>

      <div className="phone-footnote phone-footnote--cbs">
        {NATIONAL_ALERT_DATA.browserSimNotice} Our proposed service does not trigger or control MySiren.
      </div>
    </div>
  );
}
