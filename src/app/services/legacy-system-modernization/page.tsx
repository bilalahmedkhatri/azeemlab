import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { createPageMetadata } from '@/lib/site';
import styles from '@/components/services/FocusedServices.module.css';
import regional from '@/components/services/ModernizationNonprofit.module.css';

export const metadata = createPageMetadata(
  '/services/legacy-system-modernization',
  'Legacy System Modernization & ERP Integration in Canada | AzeemLab',
  'Explore legacy system modernization services in Canada, from ERP integration and data migration to replacing outdated desktop software one workflow at a time.',
);

export default function LegacySystemModernizationPage() {
  return (
    <div className={`${styles.page} ${regional.legacyPage}`}>
      <div className={regional.legacyOpening}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/services">Services</Link><span aria-hidden="true">/</span><span>Legacy system modernization</span></nav>
          <section className={regional.legacyHero} aria-labelledby="legacy-title">
            <h1 id="legacy-title">Legacy system modernization for Canadian businesses</h1>
            <div><p>Connect the ERP, CRM or accounting software you already rely on. Start with one process your team needs to improve, then plan how to integrate or replace each part in phases.</p><Link className={`${styles.primary} ${regional.legacyCta}`} href="/contact">Discuss your existing systems <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
          </section>
          <figure className={regional.systemMap}>
            <figcaption>Example: connecting an existing ERP to a dealer portal</figcaption>
            <ol><li><strong>Existing ERP</strong><span>Owns inventory, pricing and fulfilment records.</span></li><li><strong>Integration layer</strong><span>Matches product IDs, checks changes and logs rejected updates.</span></li><li><strong>Dealer portal</strong><span>Shows approved stock and order status for each account.</span></li></ol>
          </figure>
        </div>
      </div>

      <section className={styles.section}><div className={`container ${styles.split}`}><div><h2>What should you keep, connect or replace?</h2><p>Map the systems your team uses today. Identify which tool owns each record, which interfaces still work and where staff rely on a manual workaround. That tells us where to start.</p></div><dl className={regional.legacyChoices}>
        <div><dt>Keep the system of record</dt><dd>Retain a stable ERP or accounting system when it already owns invoices, stock or orders reliably. Add an approved way to read the data or submit changes for review.</dd></div>
        <div><dt>Connect the tools around it</dt><dd>Scope CRM and ERP integration while keeping your accounting software. Decide which system owns customer and order fields, how conflicts are reviewed and what happens when an update fails.</dd></div>
        <div><dt>Replace the module that limits the work</dt><dd>Move one workflow when its current tool can no longer support the users, data or access requirements. Give the new module criteria it must meet before it takes over.</dd></div>
      </dl></div></section>

      <section className={`${styles.section} ${regional.legacyExample}`}><div className={`container ${styles.split}`}><div><h2>Legacy ERP integration for Canadian manufacturers</h2><p>A first project could give a distributor or dealer access to approved stock and order status. Staff continue using the ERP for fulfilment, and the portal starts with a read-only connection.</p></div><div><h3>What we would test in this example</h3><ul><li>Products and accounts match between systems.</li><li>Each dealer can see only its authorised records.</li><li>Missing or stale stock data is visible to the person who owns it.</li><li>ERP totals match the pilot output for an agreed sample.</li></ul><Link href="/canada/regina/legacy-system-modernization">Read the Regina modernization blueprint</Link></div></div></section>

      <section className={styles.section}>
        <div className="container">
          <h2>Legacy system modernization services</h2>
          <p>Where does the work slow down? A sales rep might wait for a nightly stock report, while a warehouse supervisor needs a second person to retype every order. Each problem calls for a different change.</p>
          <div className={regional.serviceMatrix}>
            <article>
              <h3>API integration for legacy systems</h3>
              <p>When sales and warehouse teams see different stock levels, trace one order from quote to shipment. Check whether the ERP can share availability through a supported API. If it only produces scheduled files, show the last successful update and flag overdue imports before anyone promises a delivery date.</p>
              <p><strong>First test</strong> — Submit the same order twice and check that the warehouse receives a single picking request.</p>
            </article>
            <article>
              <h3>Desktop to web application migration</h3>
              <p>Take a dispatch tool that only runs on the office computer. Start with a browser view where drivers can see assigned stops and report delays. Keep route planning in the desktop application until dispatchers can verify that both views agree, including when a job changes hands mid-shift.</p>
              <p><strong>First test</strong> — Reassign a delivery and verify that only the new driver can update its status.</p>
            </article>
            <article>
              <h3>Legacy database migration</h3>
              <p>A customer may have one account in the CRM and several billing IDs in accounting. Before combining records, map those relationships and agree how to handle inactive accounts, credits and open invoices. Save a copy of the original IDs so staff can trace an old statement after the move.</p>
              <p><strong>First test</strong> — Pick an account with a partial payment and compare its outstanding balance in both systems.</p>
            </article>
          </div>
        </div>
      </section>

      <section className={regional.legacyOpening}>
        <div className={`container ${styles.split} ${regional.decision}`}>
          <div>
            <h2>Legacy application modernization or a full rewrite?</h2>
            <p>Imagine a quoting tool that calculates contract discounts correctly but needs a spreadsheet to send prices to the online store. Rebuilding the pricing rules could take longer than connecting the store to the existing calculation.</p>
            <p>Ask the sales team for examples of a standard order, a volume discount and an exception approved by a manager. Use those quotes to compare the current tool with each proposed replacement.</p>
          </div>
          <div>
            <h3>When a smaller change makes sense</h3>
            <p>If the calculation still works and the vendor supports access, build a connection that returns an approved price. Keep a review queue for exceptions so the store never publishes an unapproved discount.</p>
            <h3>When to budget for replacement</h3>
            <p>If the tool depends on an unsupported server or nobody can update its rules, document the calculations with sales and finance. Run the replacement alongside the original for a sample of real orders and investigate every price difference before switching.</p>
          </div>
        </div>
      </section>

      <section className={styles.section}><div className="container"><h2>A phased migration with checkpoints</h2><ol className={regional.migrationSteps}>
        <li><h3>Inventory dependencies</h3><p>Record data owners, scheduled jobs, vendor constraints and the business dates when changes would be disruptive.</p></li>
        <li><h3>Prove one workflow</h3><p>Use redacted samples or a test environment to check fields, permissions and normal and failed requests.</p></li>
        <li><h3>Reconcile and release</h3><p>Compare records and totals, choose the release window and agree what would trigger a rollback. Document handover and monitoring responsibilities.</p></li>
      </ol></div></section>

      <section className={`${styles.section} ${regional.legacyExample}`}><div className={`container ${styles.split}`}><div><h2>Bring one process that needs to change</h2><p>Share the systems involved, the manual steps and who depends on the output. A redacted export or process sketch is enough to start a conversation.</p><Link className={styles.primary} href="/contact">Request a modernization scope <ArrowUpRight size={18} aria-hidden="true" /></Link></div><div className={styles.questions}>
        <details><summary>Can we keep our existing ERP and accounting system?</summary><p>Often. We review supported APIs, exports, licences and which records each system owns. The scope explains what can be integrated and what may need to change.</p></details>
        <details><summary>How do you plan around downtime?</summary><p>Agree the critical hours, release checks, data backups and rollback procedure before cutover. The timeline depends on system access and how much must change at once.</p></details>
        <details><summary>How much does legacy software modernization cost?</summary><p>A read-only stock lookup needs fewer checks than a two-way integration that can change prices or post invoices. For a comparable quote, ask for separate estimates for discovery, implementation, data cleanup and testing. Include ongoing vendor licences, hosting and support in the first-year total.</p></details>
        <details><summary>Can we move a legacy application to the cloud in stages?</summary><p>Start by listing what still needs the office network, including printers, shared folders and scheduled imports. A reporting portal could move first while production stays on site. Test what staff can still do if the connection drops and how pending changes will be reconciled.</p></details>
        <details><summary>How do we connect an ecommerce website to an existing ERP?</summary><p>Choose which system controls product details, price and stock. Match variants by SKU and agree when an order reserves inventory. Test a cancellation, a partial shipment and a return before opening the connection to every customer.</p></details>
      </div></div></section>
    </div>
  );
}
