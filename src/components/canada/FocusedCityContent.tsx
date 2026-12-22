import Link from 'next/link';
import { ArrowUpRight, Check, ChevronDown, FileText, GitBranch, MessagesSquare } from 'lucide-react';
import { absoluteUrl } from '@/lib/site';
import { serviceBands, formatCad, pricingFootnote } from '@/lib/pricing';
import base from '@/app/canada/page.module.css';
import styles from './FocusedCityContent.module.css';
import {
  OshawaExistingPlatforms,
  OshawaOperationsSections,
  OshawaServiceCatalogue,
  WinnipegArchitecture,
  WinnipegEvaluationSections,
  WinnipegExistingPlatforms,
  WinnipegProductSections,
} from './CityDepthSections';

export const focusedCityPages = {
  oshawa: {
    name: 'Oshawa',
    province: 'Ontario',
    metaTitle: 'AI Workflow Automation in Oshawa, ON | AzeemLab',
    metaDescription: 'AI workflow automation for Oshawa businesses. Connect your existing website, online store, CRM or ERP and plan a focused pilot with CAD pricing.',
    headline: 'AI workflow automation',
    intro: 'Connect the website, store and business tools you already use. We build practical automations for Oshawa teams, from CRM follow-up to orders and document processing.',
    service: 'ai-automation',
    primaryLabel: 'Discuss one workflow',
    serviceLabel: 'AI workflow automation services',
    problemHeading: 'Less retyping. A clearer next step.',
    problemIntro: 'Business process automation for Oshawa small businesses starts with a recurring handoff. Choose a task your team can describe, measure and review before connecting more systems.',
    problems: [
      { title: 'Enquiries that need chasing', text: 'A form arrives, someone copies the details into a CRM, and the next person has to ask who is following up. Connect intake, duplicate checks and ownership in one workflow.' },
      { title: 'Documents that hold up work', text: 'Order forms, supplier documents and job updates sit in email. Extract agreed fields, flag missing information and send a reviewed record to the next system.' },
    ],
    sampleTitle: 'From enquiry to',
    sampleAccent: 'assigned follow-up.',
    sampleIntro: 'An illustrative workflow for a service business. This is a proposed example, not a client result or a live integration.',
    sampleInput: 'Website enquiry',
    sampleDetail: 'A customer describes a job and leaves contact details.',
    sampleSteps: ['Check required details', 'Find or create the CRM record', 'Assign an owner', 'Queue a reply for staff review'],
    sampleOutput: 'A clear owner. A reviewable reply.',
    exception: 'If an email address is missing, send the request to a review queue. If the CRM is unavailable, retry within agreed limits and alert the owner. Use a submission ID to prevent duplicate records.',
    deliverableHeading: 'What your automation build includes',
    deliverables: ['A workflow map with triggers, owners and exceptions', 'Agreed connections to your forms and business tools', 'Validation, duplicate checks and human approval points', 'A test plan using representative sample records', 'Failure alerts and a documented manual fallback', 'Source code, configuration and handover documentation'],
    fitHeading: 'Where an Oshawa automation project should start',
    fitText: 'For a manufacturer or supplier, start with an order-document handoff. For an auto service or trades business, start with a job enquiry or follow-up task. These are possible starting points, not claims about work we have delivered in Oshawa.',
    decisionHeading: 'Does this task need AI?',
    decisionText: 'A fixed rule is often enough for routing, reminders or checking required fields. AI can help when the input is variable, such as interpreting a customer message or extracting fields from a document. Keep the result reviewable before it changes customer records or sends a message.',
    relatedHref: '/canada/kelowna/ai-automation',
    relatedLabel: 'Explore another business automation scope',
    faqs: [
      { question: 'What do your AI automation services in Oshawa cover?', answer: 'We scope software workflows such as enquiry intake, CRM updates, document processing and staff follow-up. Each proposal names the systems, permitted actions, review steps and responsibilities. Hardware robotics and automated picking equipment are outside this offer.' },
      { question: 'Can you automate our existing CRM instead of replacing it?', answer: 'Often, yes. We first review the available API, account permissions and subscription requirements. If the connection is limited, we explain the options before agreeing the build. We do not need to replace your CRM merely to automate one handoff.' },
      { question: 'Can you connect our online store to an ERP we already use?', answer: 'We can scope the connection after reviewing order and stock data, available APIs or exports and each platform’s permissions. The proposal defines which system owns each field and how we test cancellations, duplicate orders and failed updates before release.' },
      { question: 'Do you have an office in Oshawa?', answer: 'We deliver remotely and do not claim an Oshawa office. We agree meeting times for Eastern Time, review points and response expectations in the proposal.' },
      { question: 'How do we measure whether the workflow helps?', answer: 'Record how long the task takes, how often it runs and which errors occur before the build. During a pilot, compare the same task and review exceptions. We agree the success measure with you rather than promise a fixed saving.' },
      { question: 'What should we send for an automation quote?', answer: 'Send a short description of one recurring task, the tools involved, who completes it and what the finished result should be. Use fictional or redacted examples initially. We confirm access and data handling before using live records.' },
    ],
  },
  winnipeg: {
    name: 'Winnipeg',
    province: 'Manitoba',
    metaTitle: 'Custom AI Software Development in Winnipeg | AzeemLab',
    metaDescription: 'Custom AI software development for Winnipeg businesses. Improve an existing AI assistant or add new capabilities to a website, store, ERP or portal.',
    headline: 'Custom AI software development',
    intro: 'Build or improve an AI tool around the way your team works. We help Winnipeg businesses connect approved knowledge and add capabilities to the software they already use.',
    service: 'ai-integrations',
    primaryLabel: 'Discuss your AI project',
    serviceLabel: 'AI integration and development services',
    problemHeading: 'Useful software starts with your process.',
    problemIntro: 'Custom AI software for Winnipeg businesses should solve a defined task. Start with who needs the tool, what information they can access and which decisions stay with a person.',
    problems: [
      { title: 'Knowledge spread across files', text: 'Staff search policies, product notes and internal documents to answer the same questions. A focused knowledge assistant can retrieve approved sources and show where an answer came from.' },
      { title: 'Systems that do not connect', text: 'A team reads a document, copies its details into a second tool and checks it again. A custom integration can prepare a structured record and route exceptions to the right reviewer.' },
    ],
    sampleTitle: 'From a question to',
    sampleAccent: 'an answer with sources.',
    sampleIntro: 'An illustrative internal knowledge assistant. This is a proposed example, not a client deployment or a live AI answer.',
    sampleInput: 'A staff question',
    sampleDetail: 'A team member asks where to find an approved procedure.',
    sampleSteps: ['Check the person’s access', 'Search approved documents', 'Prepare an answer with sources', 'Escalate when information is missing'],
    sampleOutput: 'A source to check. A person to ask.',
    exception: 'An unavailable source should produce a clear limitation, not an invented answer. Restrict retrieval to the user’s permitted documents. Test missing, outdated and conflicting information before release.',
    deliverableHeading: 'What a custom AI software project includes',
    deliverables: ['A defined use case, users and acceptance criteria', 'Approved knowledge sources and access boundaries', 'A scoped interface and existing-system integrations', 'A test set covering useful answers and failure cases', 'Usage, quality and exception monitoring in the agreed scope', 'Source code, deployment notes and team handover'],
    fitHeading: 'Business process automation for Winnipeg teams',
    fitText: 'A knowledge assistant, a document review queue or a customer portal can be a useful first release. Choose one process with a responsible owner and reliable source information. Keep your current accounting, CRM or operational software where it already does the job.',
    decisionHeading: 'Buy a tool or build custom software?',
    decisionText: 'Start by checking whether an existing product meets the need. Custom development makes sense when your access rules, data connections or workflow cannot be handled well by a standard tool. Discovery should explain that trade-off before you fund a larger build.',
    relatedHref: '/canada/moncton/ai-integrations',
    relatedLabel: 'Explore bilingual AI chatbot integration',
    faqs: [
      { question: 'What custom AI software can you build for a Winnipeg business?', answer: 'We scope knowledge assistants, document processing workflows, website chat features and integrations with business systems. The first release focuses on one task with agreed users, source data and acceptance criteria.' },
      { question: 'Can you connect AI to the software we already use?', answer: 'We review the available APIs, permissions and data formats first. The proposal confirms the systems and actions included. A read-only assistant may be a useful first step before allowing changes to operational records.' },
      { question: 'Can you improve an AI chatbot or tool we already have?', answer: 'Start with a review of the current tool, approved sources, recurring failures and running costs. We define improvements and test them against agreed examples. Access and platform limits determine whether an update, integration or module replacement is feasible.' },
      { question: 'How do you test a knowledge assistant?', answer: 'Create a representative set of questions with approved answers and sources. Include missing information, conflicting documents and access restrictions. Review answer quality, source references, escalation and running costs before launch.' },
      { question: 'Do you have a physical office in Winnipeg?', answer: 'We work remotely and do not claim a Winnipeg office. We agree Central Time meeting overlap and project communication before work begins.' },
      { question: 'Can you guarantee Canadian data residency?', answer: 'Data location and access requirements must be scoped before a platform is selected. The proposal records the agreed hosting region, external model services and data flows. Remote delivery alone is not a promise that all processing stays in Canada.' },
    ],
  },
};

type FocusedCitySlug = keyof typeof focusedCityPages;

export function FocusedCityContent({ slug }: { slug: FocusedCitySlug }) {
  const city = focusedCityPages[slug];
  const band = serviceBands.find((item) => item.slug === city.service)!;
  const pageUrl = absoluteUrl(`/en/canada/${slug}`);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', name: `${city.headline} in ${city.name}`, description: city.metaDescription, url: pageUrl, provider: { '@type': 'Organization', name: 'AzeemLab', url: absoluteUrl('/en') }, areaServed: { '@type': 'City', name: city.name, containedInPlace: { '@type': 'AdministrativeArea', name: city.province } } },
      { '@type': 'BreadcrumbList', itemListElement: [{ name: 'Home', item: absoluteUrl('/en') }, { name: 'Canada', item: absoluteUrl('/en/canada') }, { name: city.name, item: pageUrl }].map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })) },
      { '@type': 'FAQPage', mainEntity: city.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
    ],
  };

  return (
    <div className={`${base.page} ${styles.page} ${slug === 'winnipeg' ? styles.winnipeg : styles.oshawa}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <section className={styles.hero} aria-labelledby="city-title">
        <div className={styles.wrap}>
          <nav className={base.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/canada">Canada</Link><span aria-hidden="true">/</span><span>{city.name}</span></nav>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1 id="city-title">{city.headline}<span> in {city.name}.</span></h1>
              <p>{city.intro}</p>
              <div className={base.actions}><Link className={base.primary} href="/contact">{city.primaryLabel}<ArrowUpRight size={18} aria-hidden="true" /></Link><a className={base.secondary} href="#workflow-example">See an example</a></div>
              <a className={`${styles.textLink} ${styles.existingLink}`} href="#existing-platforms">
                Explore options for your current systems
              </a>
              <p className={styles.delivery}>Remote delivery · Written scope · CAD quotes</p>
            </div>
            {slug === 'winnipeg' ? <WinnipegArchitecture /> : <aside className={styles.workbench} aria-label="Illustrative project scope">
              <div className={styles.paper}><FileText size={24} aria-hidden="true" /><h2>Start with one task.</h2><p>{city.sampleInput}</p><div className={styles.paperLine} /><p>{city.sampleDetail}</p></div>
              <div className={styles.review}><Check size={22} aria-hidden="true" /><div><strong>Keep your team in control.</strong><p>Review points, clear ownership and a path for exceptions.</p></div></div>
              <p className={styles.caption}>Illustrative project plan</p>
            </aside>}
          </div>
        </div>
      </section>

      {slug === 'oshawa' ? <OshawaExistingPlatforms /> : <WinnipegExistingPlatforms />}
      {slug === 'oshawa' ? <OshawaServiceCatalogue /> : <WinnipegProductSections />}

      <section className={styles.section}>
        <div className={styles.wrap}>
          <div className={styles.sectionHeading}><h2>{city.problemHeading}</h2><p>{city.problemIntro}</p></div>
          <div className={styles.pair}>{city.problems.map((item, index) => <article className={styles.problem} key={item.title}>{index === 0 ? <MessagesSquare size={28} aria-hidden="true" /> : <GitBranch size={28} aria-hidden="true" />}<h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        </div>
      </section>

      <section className={styles.darkroom} id="workflow-example" aria-labelledby="example-title">
        <div className={styles.wrap}>
          <div className={styles.editorialHeading}><h2 id="example-title">{city.sampleTitle}<br /><em>{city.sampleAccent}</em></h2><p>{city.sampleIntro}</p></div>
          <ol className={styles.flow}>{city.sampleSteps.map((step) => <li key={step}><Check size={19} aria-hidden="true" /><span>{step}</span></li>)}</ol>
          <div className={styles.exampleEnd}><p>{city.sampleOutput}</p><details><summary>What happens when something goes wrong?<ChevronDown size={18} aria-hidden="true" /></summary><p>{city.exception}</p></details></div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.split}`}><div><h2>{city.deliverableHeading}</h2><p>Your proposal names the work, the limits and the handover. Start small enough to test the complete process.</p></div><ul className={styles.deliverables}>{city.deliverables.map((item) => <li key={item}><Check size={20} aria-hidden="true" /><span>{item}</span></li>)}</ul></div>
      </section>

      <section className={styles.localSection}>
        <div className={`${styles.wrap} ${styles.split}`}><h2>{city.fitHeading}</h2><div><p>{city.fitText}</p><Link href={`/services/${city.service}`} className={styles.textLink}>{city.serviceLabel}<ArrowUpRight size={17} aria-hidden="true" /></Link></div></div>
      </section>

      {slug === 'oshawa' ? <OshawaOperationsSections /> : <WinnipegEvaluationSections />}

      <section className={styles.section} id="process">
        <div className={styles.wrap}><div className={styles.sectionHeading}><h2>A working path from brief to handover.</h2><p>Agree the first release before expanding the project.</p></div><ol className={styles.process}>
          <li><h3>Understand</h3><p>Map the task, users, systems and exceptions. Agree what a useful result looks like.</p></li>
          <li><h3>Build and review</h3><p>Review a working version with sample data. Test access, failure cases and staff decisions.</p></li>
          <li><h3>Pilot and hand over</h3><p>Agree the release checks, train the owner and document deployment and ongoing responsibilities.</p></li>
        </ol></div>
      </section>

      <section className={styles.pricing} id="pricing"><div className={`${styles.wrap} ${styles.split}`}><div><h2>A focused start.<br />A written CAD quote.</h2><h3 className={styles.decisionHeading}>{city.decisionHeading}</h3><p>{city.decisionText}</p></div><div className={styles.pricePanel}><h3>Project starting price</h3><p>Scoped {city.serviceLabel.toLowerCase()} start from</p><strong>{formatCad(band.starter)}</strong><p>{pricingFootnote}</p><Link href="/contact" className={base.primary}>Request a project scope<ArrowUpRight size={18} aria-hidden="true" /></Link></div></div></section>

      <section className={styles.section} id="faq"><div className={`${styles.wrap} ${styles.split}`}><div><h2>Questions before<br />you start.</h2><p>Project planning for {city.name} businesses.</p></div><div className={styles.faqs}>{city.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<ChevronDown size={18} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}</div></div></section>

      <section className={styles.close}><div className={styles.wrap}><h2>Bring one problem.<br /><span>Let’s work through it.</span></h2><p>Share the task, your current tools and what a better result would look like. A short description is enough to start.</p><div className={base.actions}><Link href="/contact" className={base.primary}>{city.primaryLabel}<ArrowUpRight size={18} aria-hidden="true" /></Link><Link href={city.relatedHref} className={styles.textLink}>{city.relatedLabel}</Link></div><Link href="/canada" className={styles.back}>Explore AzeemLab in Canada</Link></div></section>
    </div>
  );
}
