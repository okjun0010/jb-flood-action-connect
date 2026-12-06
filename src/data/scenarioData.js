/**
 * Johor Bahru Flood Action Connect — Simulation Scenario Data
 *
 * IMPORTANT: All meteorological, hydrological, tidal, alert, and shelter entries
 * in this module are strictly fictional demonstration data created for academic
 * presentation purposes (SNU Smart City & Digital Transformation).
 * No real systems, forecasts, validated thresholds, coordinates, or alerts are used.
 */

export const PROJECT_META = {
  title: 'Johor Bahru Flood Action Connect',
  subtitle: 'From Flood Warning to Local Action',
  heroDescription: 'Connecting existing warnings to local action',
  simulationBanner: 'SIMULATION ONLY — No real alerts are sent',
  pilotArea: 'Sungai Chat area',
  pilotAreaNote:
    'Pilot candidate area used as an illustrative example. Weather, tide, and shelter conditions shown are fictional.',
  demoTimestamp: '16:40 MYT (Simulated Demo Time)',
};

export const FLOW_STAGES = [
  {
    id: 0,
    phase: 'Overview',
    flowWord: 'Overview',
    shortLabel: '0. Intro',
    title: 'Connecting Existing Warnings to Local Action',
    actionLabel: 'Start Demo',
  },
  {
    id: 1,
    phase: 'Monitor',
    flowWord: 'Monitor',
    shortLabel: '1. Monitor',
    title: 'Potential Flash Flood Risk Identified',
    actionLabel: 'Show National Alert',
  },
  {
    id: 2,
    phase: 'Warn',
    flowWord: 'Warn',
    shortLabel: '2. MySiren',
    title: 'MySiren National Alert (Existing Channel)',
    actionLabel: 'Review Local Guidance',
  },
  {
    id: 3,
    phase: 'Verify',
    flowWord: 'Verify',
    shortLabel: '3. Verify',
    title: 'Local Operator Review & Verification',
    actionLabel: 'Approve Local Guidance',
  },
  {
    id: 4,
    phase: 'Guide',
    flowWord: 'Guide',
    shortLabel: '4. WhatsApp',
    title: 'WhatsApp Local Guidance Delivery',
    actionLabel: 'View Shelter Information',
  },
  {
    id: 5,
    phase: 'Respond',
    flowWord: 'Respond',
    shortLabel: '5. Shelters',
    title: 'Resident Checks Shelter & Action Info',
    actionLabel: 'Reset Demo',
  },
];

export const FIVE_PILLAR_FLOW = [
  { step: 1, key: 'Monitor', desc: 'Rainfall, river level & tide observation' },
  { step: 2, key: 'Warn', desc: 'MySiren national CBS warning (separate workflow)' },
  { step: 3, key: 'Verify', desc: 'Local operator checks area & shelter status' },
  { step: 4, key: 'Guide', desc: 'WhatsApp local guidance to opted-in residents' },
  { step: 5, key: 'Respond', desc: 'Resident reviews shelter & safety information' },
];

export const MONITORING_SCENARIO = {
  area: 'Sungai Chat area',
  status: 'Potential flash flood risk',
  explanation:
    'Heavy rainfall and high tide may slow drainage in the Sungai Chat area.',
  fictionalNotice:
    'Fictional scenario for presentation only — does not use real-time forecasts or validated operational thresholds.',
  tideDistinctionNote:
    'Represents a temporary high-tide drainage condition coinciding with heavy rain (distinct from long-term sea-level rise).',
  indicators: [
    {
      id: 'saifon',
      system: 'SAIFON',
      label: 'Rainfall Monitoring',
      value: 'Heavy rainfall',
      severity: 'warning',
      integrationBadge: 'Existing local monitoring · Proposed JBIOCC feed',
      detail: 'Existing JB flood monitoring (rainfall, water level, CCTV & field sirens). Automatic full link to JBIOCC is not assumed.',
    },
    {
      id: 'river',
      system: 'Hydrology (Simulated)',
      label: 'River Level',
      value: 'Rising',
      severity: 'warning',
      integrationBadge: 'Simulated reading',
      detail: 'Illustrative local channel water level condition in the Sungai Chat catchment.',
    },
    {
      id: 'tide',
      system: 'Tide Information',
      label: 'Coastal / Straits Tide',
      value: 'High tide expected',
      severity: 'amber',
      integrationBadge: 'Proposed integration',
      detail: 'Temporary high tide can slow river discharge to the sea during heavy downpours.',
    },
    {
      id: 'area-status',
      system: 'Pilot Candidate Zone',
      label: 'Area & Risk Status',
      value: 'Sungai Chat area — Potential flash flood risk',
      severity: 'danger',
      integrationBadge: 'Demonstration scenario',
      detail: 'Fictional flash flood scenario for presentation walkthrough.',
    },
  ],
};

export const NATIONAL_ALERT_DATA = {
  channelName: 'MySiren (Simulated CBS View)',
  headerBadge: 'SIMULATED NATIONAL ALERT',
  bodyLines: [
    'Flood warning for the Sungai Chat area.',
    'Follow instructions from the relevant authorities.',
  ],
  opsExplanation:
    'National alert shown as a simulation. MySiren is operated through its own authorized workflow.',
  opsSubnote:
    'Cell Broadcast System (CBS) reaches compatible handsets without phone-number registration. Following the Nov 29, 2026 nationwide test and Dec 4 readiness announcement, MySiren operates via authorized national agencies. Direct MBJB triggering is unconfirmed and NOT assumed here.',
  browserSimNotice:
    'Browser-rendered simulation — NOT a real Cell Broadcast (CBS) transmission.',
};

export const OPERATOR_REVIEW_DATA = {
  hubCandidate: 'Candidate Operations Hub: JBIOCC / Municipal Duty Officer',
  proposalDisclaimer:
    'Proposed workflow — institutional review procedure and data-sharing agreements are not yet established.',
  checklist: [
    {
      key: 'area',
      label: 'Affected area',
      value: 'Sungai Chat area (Pilot candidate example)',
    },
    {
      key: 'warning',
      label: 'Warning status',
      value: 'Simulated MySiren flood warning context observed',
    },
    {
      key: 'hydro',
      label: 'Rainfall and tide information',
      value: 'SAIFON: Heavy rainfall · River: Rising · Tide: High tide expected',
    },
    {
      key: 'shelter',
      label: 'Shelter information',
      valueWhenAvailable: 'MyDIMS / JKM reference: 1 Open, 1 Closed (Demonstration data)',
      valueWhenUnavailable: 'Shelter status unavailable — fallback advisory selected',
    },
    {
      key: 'verifiedAt',
      label: 'Last verified time',
      isDynamicTime: true,
    },
  ],
};

export const WHATSAPP_GUIDANCE_DATA = {
  channelTitle: 'JB Local Flood Guidance (Simulation)',
  simBadge: 'WhatsApp-style UI simulation — Not an official account or real message',
  headerTitle: 'SIMULATED LOCAL FLOOD GUIDANCE',
  areaLine: 'Area: Sungai Chat area',
  riskLine: 'Heavy rainfall and high tide may increase local flood risk.',
  authorityLine: 'Please follow the latest instructions from the relevant authorities.',
  shelterLine: 'A shelter information link is available below.',
  emergencyLine: 'If you are in immediate danger, contact emergency services.',
  optOutStatusTitle: 'Resident has not opted in to WhatsApp guidance',
  optOutExplanation:
    'Because WhatsApp local guidance requires prior resident consent, no WhatsApp message is dispatched in this state. Notice that the simulated MySiren national CBS alert still appeared on compatible phones without opt-in.',
  safetyGuidanceItems: [
    'Avoid walking or driving through flooded roads, underpasses, or fast-moving water.',
    'Move essential items and electrical devices to higher levels if water begins rising.',
    'Monitor official announcements from authorized disaster agencies and local authorities.',
    'Note: This prototype does not verify or guarantee the safety of any travel route.',
  ],
  emergencyContacts: [
    {
      name: 'Malaysia Emergency Response Services (MERS)',
      number: '999 (Reference only — calls disabled in demo)',
      note: 'For immediate life-threatening emergencies in a real event.',
    },
    {
      name: 'Official Disaster Portal / Agency Reference',
      number: 'NADMA / JKM / Local Authority Channels',
      note: 'Consult official government channels during actual weather events.',
    },
  ],
};

export const SHELTER_DEMO_DATA = {
  sourceNote:
    'Connects existing JKM / MyDIMS shelter records for easier resident viewing — does not create a separate shelter registry (Proposed integration).',
  shelters: [
    {
      id: 'shelter-a',
      name: 'Shelter A — Demonstration Data',
      status: 'Open',
      isOpen: true,
      note: 'Fictional shelter entry for academic demonstration. No real street address or map coordinates are assigned.',
    },
    {
      id: 'shelter-b',
      name: 'Shelter B — Demonstration Data',
      status: 'Closed',
      isOpen: false,
      note: 'Fictional closed/standby center entry illustrating why verified opening status matters before residents move.',
    },
  ],
  unavailableMessage:
    'Shelter status is currently unavailable. Check the official disaster information service or contact the relevant authorities.',
  bottomDisclaimer:
    'Shelter status shown here is simulated. In a real service, information must be verified with the responsible agency.',
  noGuaranteeNotice:
    'Demonstration only — this interface does not provide navigation or guarantee shelter capacity or route safety.',
};

export const ARCHITECTURE_LAYERS = {
  existingSystems: [
    {
      title: 'SAIFON / JPS / METMalaysia',
      role: 'Existing Monitoring & Weather Context',
      desc: 'Rainfall sensors, river water levels, CCTV, field sirens, and meteorological warnings.',
      tag: 'Existing systems',
    },
    {
      title: 'Tide Information',
      role: 'Coastal & Estuarine Drainage Factor',
      desc: 'Temporary high tide data indicating slower drainage into the Straits during heavy rainfall.',
      tag: 'Existing hydrographic data',
    },
    {
      title: 'JKM / MyDIMS Shelter Information',
      role: 'Existing Official Shelter Information',
      desc: 'Provides relief center locations, open/closed status, and capacity records.',
      tag: 'Existing service',
    },
  ],
  proposedCoordination: {
    hubLabel: 'Candidate Hub: JBIOCC / Local Operations Team',
    agreementBadge: 'Proposed / subject to agency agreement',
    steps: [
      {
        title: 'Area Matching',
        desc: 'Map local rainfall, rising river level, and high tide context to target pilot neighborhoods (e.g., Sungai Chat area).',
      },
      {
        title: 'Information Verification',
        desc: 'Cross-check national warning context and latest JKM / MyDIMS shelter availability with timestamp.',
      },
      {
        title: 'Operator Approval',
        desc: 'Designated local duty officer reviews and approves supplemental resident guidance prior to dispatch.',
      },
    ],
  },
  communicationChannels: {
    mySiren: {
      title: 'MySiren',
      badge: 'Existing national alert channel',
      controlNote: 'Separate authorized national workflow — NOT controlled or triggered by this service',
      points: [
        'Cell Broadcast System (CBS) to compatible mobile phones in target cells',
        'No prior phone number sign-up required',
        'Delivers concise urgent national flood warning',
      ],
    },
    whatsApp: {
      title: 'WhatsApp Local Guidance',
      badge: 'Proposed local guidance channel',
      controlNote: 'Delivered only to residents with prior opt-in after local operator approval',
      points: [
        'Provides local context (e.g., heavy rain + high tide drainage risk)',
        'Links existing verified shelter status (or explicit unavailable notice)',
        'Includes concise safety reminders & emergency reference',
      ],
    },
    residents: {
      title: 'Residents (e.g., Sungai Chat Area)',
      summary: 'Receive immediate warning via MySiren + actionable local follow-up, safety guidance, and shelter status via WhatsApp.',
    },
  },
};
