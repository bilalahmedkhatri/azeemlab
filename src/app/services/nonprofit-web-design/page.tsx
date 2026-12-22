import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { createPageMetadata } from '@/lib/site';
import styles from '@/components/services/FocusedServices.module.css';
import regional from '@/components/services/ModernizationNonprofit.module.css';

export const metadata = createPageMetadata(
  '/services/nonprofit-web-design',
  'Nonprofit Web Design for Canadian Charities | AzeemLab',
  'Nonprofit website design and redesign for Canadian charities. Plan bilingual WordPress pages, online donation forms and volunteer registration your team can manage.',
);

export default function NonprofitWebDesignPage() {
  return (
    <div className={`${styles.page} ${regional.nonprofitPage}`}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/services">Services</Link><span aria-hidden="true">/</span><span>Nonprofit web design</span></nav>
        <section className={regional.nonprofitHero} aria-labelledby="nonprofit-title">
          <div><h1 id="nonprofit-title">Nonprofit web design for Canadian charities</h1><p>Help people find your programs, volunteer or give. Build or improve a bilingual website your team can update as services and campaigns change.</p><Link className={styles.primary} href="/contact">Discuss your nonprofit website <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
          <div className={regional.journeyNav}><h2>Plan your visitor journeys</h2><a href="#donations">Make a donation</a><a href="#volunteers">Become a volunteer</a><a href="#programs">Find a program</a></div>
        </section>
      </div>

      <section className={regional.journeys} aria-labelledby="journeys-title"><div className="container">
        <h2 id="journeys-title">Give each visitor a clear next step</h2>
        <article id="donations"><h3>Donation website design</h3><p>Show what the campaign funds, then guide donors to your approved donation tool. Test the mobile handoff, confirmation and return path. Your team and provider define receipt wording and responsibilities.</p></article>
        <article id="volunteers"><h3>Volunteer sign-up</h3><p>Publish the role, time commitment and application steps. Ask for the details needed for initial screening, then route submissions to the staff member responsible for replying.</p></article>
        <article id="programs"><h3>Program and service information</h3><p>Make location, availability, language options and how to access a service easy to find. Give program staff a page template they can update without changing the site layout.</p></article>
      </div></section>

      <section className={styles.section}>
        <div className={`container ${regional.story}`}>
          <div>
            <h2>What belongs on a charity website homepage?</h2>
            <p>Start with the question someone might ask when they call your office. For a community food centre, that could be “Can I pick up groceries today?” A person on a phone should find the answer even while a major fundraising campaign is running.</p>
            <p>For nonprofit websites serving several neighbourhoods, give each location a page with its hours, transit directions, eligibility and a contact for last-minute changes. Link to those pages from the homepage and any campaign that mentions the service.</p>
          </div>
          <aside>
            <h3>Sample homepage for a food centre</h3>
            <dl>
              <dt>Find food today</dt>
              <dd>Lead with the next pickup time, what to bring and a phone number for anyone who needs help arranging a visit.</dd>
              <dt>Support the pantry</dt>
              <dd>Explain what the current appeal funds. Offer a financial donation and a separate list of items the centre can accept this week.</dd>
              <dt>Join a shift</dt>
              <dd>Show which shifts need help, whether training is provided and when a coordinator will reply. Remove filled roles from the list.</dd>
            </dl>
          </aside>
        </div>
      </section>

      <section className={regional.journeys}>
        <div className="container">
          <h2>Online donation forms for Canadian charities</h2>
          <p>A donor who follows a winter appeal from an email expects to see the same appeal on the giving form. We check that the campaign name, fund and language carry through to the point where the donor confirms their gift.</p>
          <article>
            <h3>CanadaHelps integration</h3>
            <p>Already using CanadaHelps? We review the donation form your team manages and compare linking to the hosted page with placing a supported form on your site. Try both on a phone. Check that the keyboard leaves the amount visible and that a donor can correct an error without losing their place.</p>
          </article>
          <article>
            <h3>Monthly giving pages</h3>
            <p>Explain what regular contributions help your organisation plan for. Make the difference between a one-time gift and a monthly donation clear beside the amount. Before launch, verify the frequency shown in the confirmation and tell donors whom to contact to change a recurring gift.</p>
          </article>
          <article>
            <h3>Donor CRM integration</h3>
            <p>Trace a test gift into the fundraising report. Check the campaign code, gift amount and donor match, then repeat with a returning supporter. If the platform provides an export, agree who imports it, how often and how staff review possible duplicates before merging donor records.</p>
          </article>
        </div>
      </section>

      <section className={styles.section}><div className={`container ${styles.split}`}>
        <div><h2>Try a sample nonprofit site plan</h2><p>This example shows how a visitor journey connects to the pages and content your team maintains. Open a scenario to see what should be checked before launch.</p></div>
        <div className={`${styles.questions} ${regional.nonprofitDemo}`}>
          <details open><summary>Test the donation journey</summary><p>A visitor opens a campaign page, chooses to give and reaches the approved donation form. After a test donation, verify confirmation, expected receipt delivery and the path back to the site.</p></details>
          <details><summary>Update a program in the CMS</summary><p>An editor updates service hours in a draft, previews the change on a phone and sends it for review. The publisher verifies the new hours and the contact details before publishing.</p></details>
          <details><summary>Review English and French pages</summary><p>Walk through both versions of a program page. Confirm that navigation, page content, form labels and confirmations match the selected language. Route future changes to the assigned reviewers.</p></details>
        </div>
      </div></section>

      <section className={`${styles.section} ${regional.editorialBand}`}><div className={`container ${styles.split}`}>
        <div><h2>Bilingual nonprofit website development in Canada</h2><p>Plan English and French content at the same time. Agree which pages launch in both languages, who supplies and approves translations, and how staff keep program updates aligned after launch.</p></div>
        <div><h3>Accessibility and content handover</h3><p>Review keyboard navigation, visible focus, readable contrast, form labels and meaningful image descriptions. Confirm the accessibility target and testing scope in your proposal, including any third-party donation forms.</p><p>Give staff reusable sections for campaigns, programs and events. Agree editor access, publishing responsibilities and how to update time-sensitive information.</p></div>
      </div></section>

      <section className={styles.section}>
        <div className={`container ${styles.split}`}>
          <div>
            <h2>WordPress web design for nonprofits</h2>
            <p>If your team already uses WordPress, bring a recent edit that needed outside help. We can use it to decide whether a reusable page template, a simpler editing screen or a wider nonprofit website redesign would solve the problem.</p>
            <p>For example, a single event listing can supply the date, location and registration link to both the calendar and homepage. When a venue changes, a coordinator updates it once and checks both pages in preview.</p>
          </div>
          <div>
            <h3>Keep useful pages easy to find</h3>
            <p>Review the pages people reach from Google, partner directories and printed flyers. Keep working addresses where possible. If a program moves, redirect its old link to the updated program and check the QR code on the flyer before launch.</p>
            <h3>Plan for the next volunteer handover</h3>
            <p>Record who controls the domain, hosting and donation account. Give editors their own logins and a short guide to publishing events, retiring appeals and restoring a previous draft. Ask someone new to complete one update using the guide.</p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${regional.journeys}`}><div className={`container ${styles.split}`}>
        <div><h2>Improve the website you already have</h2><p>Share your current site, the pages people use most and what staff struggle to update. We review content, donation and signup tools, and whether a focused update or a migration fits the project.</p><Link className={styles.primary} href="/contact">Request a nonprofit website scope <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        <div className={styles.questions}>
          <details><summary>Can we keep our current donation provider?</summary><p>Where the provider supports it, we can scope a hosted link or an embedded form. Confirm how the provider handles receipts, accessibility, translations and reporting before selecting the approach.</p></details>
          <details><summary>How much does a not-for-profit website cost?</summary><p>Count the distinct layouts, pages to migrate, languages and forms that need testing. Ask for a separate price for writing, translation, photography and staff training. For a board budget, show the launch cost alongside annual hosting, maintenance and fundraising platform fees.</p></details>
          <details><summary>What can a small nonprofit launch on a limited budget?</summary><p>Start with a homepage, a reusable program page, contact details and a tested donation link. Add a volunteer form if someone can manage replies. A searchable directory can wait until there are enough programs to make filtering useful.</p></details>
          <details><summary>How can we measure donations from a campaign page?</summary><p>Track visits and clicks to the donation form, then compare them with confirmed gifts in your provider’s campaign report. Count a gift only when the provider confirms it. Keep donor names and email addresses out of website analytics.</p></details>
          <details><summary>What should we include in a quote request?</summary><p>Share your mission, audience, site address, languages, key journeys and preferred launch date. Note who will approve content and which recurring platform costs the project should account for.</p></details>
          <Link href="/services/web-design">Explore AzeemLab web design and development</Link>
        </div>
      </div></section>
    </div>
  );
}
