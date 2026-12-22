'use client';

import { useState } from 'react';
import styles from './FocusedServices.module.css';

const leadCases = {
  fresh: { label: 'New enquiry', record: 'Contact created', action: 'Follow-up assigned to sales', message: 'Draft ready for staff approval' },
  repeat: { label: 'Repeat enquiry', record: 'Existing contact updated', action: 'Current owner notified', message: 'Existing follow-up task reused' },
  missing: { label: 'Missing email', record: 'Enquiry retained for review', action: 'Intake owner notified', message: 'Reply held until contact details are confirmed' },
};

export function LeadWorkflowDemo() {
  const [scenario, setScenario] = useState<keyof typeof leadCases>('fresh');
  const result = leadCases[scenario];
  return (
    <figure className={styles.leadDemo} id="workflow-demo">
      <figcaption><strong>Try the lead routing example</strong><span>Simulation with sample data</span></figcaption>
      <div className={styles.scenarios} role="group" aria-label="Lead routing scenario">
        {(Object.keys(leadCases) as (keyof typeof leadCases)[]).map((key) => (
          <button key={key} type="button" aria-pressed={scenario === key} onClick={() => setScenario(key)}>{leadCases[key].label}</button>
        ))}
      </div>
      <dl aria-live="polite">
        <div><dt>CRM record</dt><dd>{result.record}</dd></div>
        <div><dt>Next action</dt><dd>{result.action}</dd></div>
        <div><dt>Follow-up</dt><dd>{result.message}</dd></div>
      </dl>
    </figure>
  );
}

const trackingCases = {
  success: { label: 'Form accepted', count: 1, reason: 'The site confirms a successful submission. The lead event is eligible to fire once.' },
  error: { label: 'Form rejected', count: 0, reason: 'The submission fails validation or returns an error. There is no successful lead to record.' },
  duplicate: { label: 'Repeat click', count: 1, reason: 'Both clicks belong to the same accepted submission. Keep one event for that submission.' },
};

export function TrackingDemo() {
  const [scenario, setScenario] = useState<keyof typeof trackingCases>('success');
  const result = trackingCases[scenario];
  return (
    <figure className={styles.trackingDemo} id="tracking-demo">
      <figcaption><strong>Conversion tracking test</strong><span>Simulated QA run</span></figcaption>
      <div className={styles.scenarios} role="group" aria-label="Conversion tracking scenario">
        {(Object.keys(trackingCases) as (keyof typeof trackingCases)[]).map((key) => (
          <button key={key} type="button" aria-pressed={scenario === key} onClick={() => setScenario(key)}>{trackingCases[key].label}</button>
        ))}
      </div>
      <div className={styles.eventResult} aria-live="polite">
        <div><code>generate_lead</code><span>Expected events</span></div>
        <strong>{result.count}</strong>
        <p>{result.reason}</p>
      </div>
    </figure>
  );
}
