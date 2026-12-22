import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { TrackingDemo } from '@/components/services/FocusedServiceDemos';
import styles from '@/components/services/FocusedServices.module.css';
import { createPageMetadata } from '@/lib/site';

export const metadata = createPageMetadata(
  '/services/analytics-setup',
  'GA4 & Conversion Tracking Setup for Canadian SMBs | AzeemLab',
  'GA4 and Google Tag Manager setup for Canadian small businesses. Measure successful forms, bookings and purchases with tested conversion tracking.',
);

export default function AnalyticsSetupPage() {
  return (
    <div className={`${styles.page} ${styles.analyticsPage}`}>
      <div className={styles.analyticsOpening}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/services">Services</Link><span aria-hidden="true">/</span><span>Analytics setup</span></nav>
          <section className={styles.analyticsHero} aria-labelledby="analytics-title">
            <h1 id="analytics-title">GA4 setup and conversion tracking</h1>
            <p>For Canadian small businesses that need to know which visits turn into enquiries, bookings or sales. Set up Google Analytics 4 and Google Tag Manager, or fix the tracking on the website you already run.</p>
            <div className={styles.actions}><Link className={styles.primary} href="/contact">Discuss your analytics setup <ArrowUpRight size={18} aria-hidden="true" /></Link><a href="#tracking-demo">Try the event test</a></div>
          </section>
          <TrackingDemo />
        </div>
      </div>

      <section className={styles.section}><div className="container">
        <h2>Decide which actions count</h2>
        <p>A measurement plan ties each key event to a business outcome and names the signal that confirms it. Start with the actions your team uses to make decisions.</p>
        <dl className={styles.measurement}>
          <div><dt>Enquiries</dt><dd>With Google Tag Manager form tracking, send a lead event after your website confirms receipt. Check inline forms and redirects separately.</dd></div>
          <div><dt>Bookings</dt><dd>Track a completed booking when the booking tool exposes a confirmation signal. Review access before scoping a separate booking domain.</dd></div>
          <div><dt>Online sales</dt><dd>Review the existing store integration first. Test purchase events with an order identifier, value and currency, and check overlapping tags for duplicates.</dd></div>
        </dl>
      </div></section>

      <section className={styles.auditBand}><div className={`container ${styles.split}`}>
        <div><h2>Keep control of your accounts</h2><p>Use GA4 properties and Tag Manager containers owned by your business. Scope the access needed for review and agree who can publish changes. Existing setups start with an audit of tags, triggers, consent settings and reports.</p></div>
        <div><h3>What gets tested</h3><p>Review successful submissions, errors, repeat clicks and the consent states relevant to the site. Use Tag Assistant preview to inspect tag behaviour and GA4 DebugView to inspect events received during testing.</p><p>Check that event parameters exclude personal details such as email addresses and form messages. Record expected versus observed results so your team can repeat the checks later.</p><a href="https://support.google.com/analytics/answer/7201382?hl=en">Google’s DebugView guide</a></div>
      </div></section>

      <section className={styles.section}><div className={`container ${styles.split}`}>
        <div><h2>What you get at handover</h2><ul className={styles.handover}><li>An event map with business outcomes and triggers.</li><li>A record of the tag changes and the tests performed.</li><li>Guidance on where to review key events and investigate unexpected totals.</li><li>Account ownership, publishing access and maintenance responsibilities documented.</li></ul></div>
        <div className={styles.questions}>
          <details><summary>Can you fix tracking without replacing our website?</summary><p>Often. We review the current property, site platform and tag setup. Some fixes require a change to how the site reports a successful action.</p></details>
          <details><summary>Why might GA4 and our CRM show different totals?</summary><p>They measure different things. Consent choices, blockers, duplicate submissions and attribution rules can all affect the comparison. Check a known example in both systems first.</p></details>
          <details><summary>What affects the setup quote?</summary><p>Scope depends on the number of sites, forms, booking tools, checkout flows and existing tag issues. Share your website and the actions you want to measure for a written quote.</p></details>
          <Link href="/services/lead-follow-up-automation">Connect enquiries to your CRM</Link>
        </div>
      </div></section>
      <section className={styles.analyticsClose}><div className="container"><h2>Start with one conversion you need to trust</h2><p>Share the page, what counts as success and where you currently see the result.</p><Link className={styles.primary} href="/contact">Request a tracking scope <ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
    </div>
  );
}
