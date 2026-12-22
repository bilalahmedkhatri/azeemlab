import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { LeadWorkflowDemo } from '@/components/services/FocusedServiceDemos';
import styles from '@/components/services/FocusedServices.module.css';
import { createPageMetadata } from '@/lib/site';

export const metadata = createPageMetadata(
  '/services/lead-follow-up-automation',
  'Lead Follow-Up & CRM Automation for Small Businesses | AzeemLab',
  'Automate lead assignment and follow-up for your small business. Connect website enquiries to your CRM, check duplicates and give staff control over replies.',
);

export default function LeadFollowUpAutomationPage() {
  return (
    <div className={`${styles.page} ${styles.leadPage}`}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/services">Services</Link><span aria-hidden="true">/</span><span>Lead follow-up automation</span></nav>
        <section className={styles.leadHero} aria-labelledby="lead-title">
          <div>
            <h1 id="lead-title">Lead follow-up automation for small businesses</h1>
            <p>Connect your website enquiries to the CRM your team already uses. Give each lead an owner, a next action and a clear place to review the reply.</p>
            <Link className={styles.primary} href="/contact">Discuss your lead workflow <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <LeadWorkflowDemo />
        </section>
      </div>

      <section className={styles.section}><div className="container">
        <h2>From website enquiry to CRM follow-up</h2>
        <p>Start with one intake source and one team. Define the minimum information staff need to respond, then agree how existing leads, invalid submissions and repeat requests should be handled.</p>
        <ol className={styles.leadSteps}>
          <li><h3>Check the request</h3><p>Use confirmed form submissions or another agreed trigger. Validate the fields your CRM needs and keep incomplete requests in a review queue.</p></li>
          <li><h3>Match the record</h3><p>Use the submission identifier to recognise retries. Match the contact using agreed rules so a returning prospect reaches the right owner.</p></li>
          <li><h3>Assign the follow-up</h3><p>Route by service type, territory or an agreed assignment rule. Set a fallback owner for unclassified requests and make pending work visible.</p></li>
          <li><h3>Review the reply</h3><p>Prepare a draft for staff approval where useful. Apply your agreed channel, consent and message limits before any customer communication.</p></li>
        </ol>
      </div></section>

      <section className={styles.leadBand}><div className={`container ${styles.split}`}>
        <div><h2>Build around the website and CRM you already have</h2><p>We review how the form confirms delivery, what your CRM allows and who owns each field. Platform access, subscriptions and integration limits shape the proposal.</p></div>
        <div><h3>What happens when a connection fails?</h3><p>Retain the original enquiry, retry within agreed limits and alert the person responsible. Test replay with the same submission identifier so recovery cannot silently create a second follow-up task.</p><h3>What changes the quote?</h3><p>The number of intake sources, routing rules, data cleanup and support needs affect scope. Your written quote separates implementation, third-party costs and any ongoing maintenance.</p></div>
      </div></section>

      <section className={styles.section}><div className={`container ${styles.split}`}>
        <div><h2>Before you automate lead assignment</h2><p>Bring a redacted enquiry, your form and CRM names, and the rules staff use to choose the next owner.</p><Link className={styles.primary} href="/contact">Request a workflow scope <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        <div className={styles.questions}>
          <details><summary>Can we keep our existing CRM?</summary><p>We check its API or supported integrations, available fields and permissions. The scope identifies what can be reused and where a manual review is needed.</p></details>
          <details><summary>Can staff approve every reply?</summary><p>Yes. A workflow can create the record and task automatically while staff review the draft, edit the message and decide when to send it.</p></details>
          <details><summary>How do we check that it is working?</summary><p>Test new, repeat and incomplete enquiries, then simulate an unavailable CRM. Review task ownership and unresolved exceptions during the pilot.</p></details>
          <Link href="/services/ai-automation">Explore AI workflow automation</Link>
        </div>
      </div></section>
    </div>
  );
}
