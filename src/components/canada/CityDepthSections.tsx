import Link from 'next/link';
import s from './FocusedCityContent.module.css';

const existingWorkflows = [
  {
    title: 'Website and CRM integration',
    text: 'Keep your current website and connect its enquiry or quote forms to your CRM. Match repeat submissions to the right record, assign an owner and check that a failed handoff can be recovered without losing the original enquiry.',
    outcome: 'Test the handoff from submitted form to assigned follow-up.',
  },
  {
    title: 'E-commerce order and inventory integration',
    text: 'Connect the store you already run to the system that owns stock or fulfilment. Agree how product identifiers, cancellations and partial shipments map before syncing orders or inventory. Test mismatched records before allowing live updates.',
    outcome: 'Start with a single order flow and verify stock stays consistent.',
  },
  {
    title: 'ERP and accounting workflow automation',
    text: 'Use the ERP or accounting platform you already rely on. Start by reading orders, comparing approved records or preparing a draft for staff review. Check available APIs or exports and agree who approves any changes to financial or inventory records.',
    outcome: 'Keep the ERP as the source of truth and automate one handoff.',
  },
  {
    title: 'Connect an existing AI tool to everyday work',
    text: 'If staff already use an AI assistant to summarise messages or extract document fields, scope how a reviewed result reaches the next tool. Define which output fields must be checked and what happens when the assistant cannot produce a usable result.',
    outcome: 'Move a reviewed result into the workflow with a clear owner.',
  },
];

export function OshawaExistingPlatforms() {
  return (
    <section className={s.localSection} id="existing-platforms" aria-labelledby="oshawa-existing-title">
      <div className={s.wrap}>
        <div className={s.sectionHeading}>
          <h2 id="oshawa-existing-title">Connect the systems your Oshawa business already uses</h2>
          <p>Start with the step your team still handles by hand. We review the current platforms, available connections and ownership of each record before proposing a pilot.</p>
        </div>
        <div className={s.catalogue}>
          {existingWorkflows.map((workflow) => (
            <article key={workflow.title}>
              <h3>{workflow.title}</h3>
              <div><p>{workflow.text}</p><strong>{workflow.outcome}</strong></div>
            </article>
          ))}
        </div>
        <p className={s.afterNote}>For a project review, send your platform names, the current manual step and the result your team needs. A redacted example helps us understand the workflow.</p>
        <Link href="/contact" className={s.textLink}>Discuss an integration</Link>
      </div>
    </section>
  );
}

export function WinnipegExistingPlatforms() {
  return (
    <section className={s.localSection} id="existing-platforms" aria-labelledby="winnipeg-existing-title">
      <div className={s.wrap}>
        <div className={s.sectionHeading}>
          <h2 id="winnipeg-existing-title">Upgrade the software your Winnipeg team already uses</h2>
          <p>An existing AI tool, website, online store, ERP or internal portal may already handle most of the job. Review where it falls short and choose a focused improvement based on what that system supports.</p>
        </div>
        <div className={s.productGrid}>
          <article className={s.featuredProduct}>
            <h3>Improve an existing AI assistant</h3>
            <p>Review real examples where the assistant gives incomplete answers, misses a source or sends too many requests to staff. Test better source retrieval, clearer escalation, or a model change against the same examples before switching production traffic.</p>
            <ul>
              <li>Bring a few redacted examples of good and poor answers.</li>
              <li>Agree how you will measure quality, response time and cost.</li>
              <li>Keep a fallback while the new version is being evaluated.</li>
            </ul>
          </article>
          <article>
            <h3>Add AI to an existing website or online store</h3>
            <p>Add a bounded customer assistant or improve an existing one. Use approved product and help content, define when it should hand off to staff and keep account-specific information behind the appropriate access checks.</p>
          </article>
          <article>
            <h3>Extend an ERP, CRM or custom portal</h3>
            <p>Add a search, reporting or document review feature around the software your team already knows. Review permissions, vendor limits and data access first. A read-only pilot can help establish whether the feature is worth extending.</p>
          </article>
        </div>
        <p className={s.afterNote}>A review can identify what to configure, what to integrate and which module may need replacing. If a change affects a live system, agree how to test it and roll it back before release.</p>
        <Link href="/contact" className={s.textLink}>Discuss a software upgrade</Link>
      </div>
    </section>
  );
}

const workflows = [
  { title: 'Lead intake and follow-up', text: 'Collect the details your team needs, check for an existing contact and assign a follow-up task. Agree which messages staff approve and when an unanswered enquiry should be escalated.', outcome: 'A contact record with a responsible owner.' },
  { title: 'Document processing and review', text: 'Turn a repeatable document type into a draft record. Check required fields against the source and hold unclear values for a reviewer rather than silently writing them into another system.', outcome: 'A review queue with the original document attached.' },
  { title: 'Job updates and customer notifications', text: 'Use an approved change in job status to prepare the next update. Define the recipient, message content and permission to send. Keep sensitive details out of notifications that do not need them.', outcome: 'A consistent update with an activity history.' },
  { title: 'Operational reporting', text: 'Bring agreed records together on a schedule. Set one definition for each measure, show the reporting period and link exceptions to their source so someone can investigate the numbers.', outcome: 'A repeatable report your team can check.' },
];

export function OshawaServiceCatalogue() {
  return <section className={s.section} id="automation-services"><div className={s.wrap}>
    <div className={s.sectionHeading}><h2>Choose the workflow that is slowing you down.</h2><p>AI automation services in Oshawa can start with one connection between existing tools. These are scoping examples: your proposal defines what can be built with the access and data you have.</p></div>
    <div className={s.catalogue}>{workflows.map(item => <article key={item.title}><h3>{item.title}</h3><div><p>{item.text}</p><strong>{item.outcome}</strong></div></article>)}</div>
  </div></section>;
}

export function OshawaOperationsSections() {
  return <>
    <section className={s.localSection} id="industry-workflows"><div className={s.wrap}><div className={s.sectionHeading}><h2>Different operations. Different starting points.</h2><p>A business process automation project should match the work on the ground. Discuss the example closest to your operation, then replace the assumptions with your own process.</p></div>
      <div className={s.industryGrid}>
        <article><h3>Manufacturers and suppliers</h3><p>Start with a repeatable order or supplier-document handoff. Identify the fields that need checking, the system of record and the person who can resolve a mismatch. Keep production decisions outside an unreviewed AI step.</p></article>
        <article><h3>Trades and service teams</h3><p>Start with incoming job enquiries. Capture the location, requested work and contact details before assigning a task. Confirm the job manually when scheduling, pricing or availability needs a person’s judgement.</p></article>
        <article><h3>Professional services</h3><p>Start with a structured intake or recurring report. Separate administrative routing from advice and decisions. Agree how sensitive documents enter the process and which staff members can open them.</p></article>
        <article><h3>Distributors and online sellers</h3><p>Start with a stock enquiry or order update. Confirm which platform owns inventory and how often the destination can be updated. Test returns, missing products and conflicting records before connecting live operations.</p></article>
      </div>
    </div></section>
    <section className={s.section} id="integration-plan"><div className={`${s.wrap} ${s.split}`}><div><h2>Connect the tools.<br />Keep a clear source of truth.</h2><p>CRM integration and workflow automation depend on more than a platform logo. We check the connection before committing to the workflow.</p><Link href="/services/ai-automation" className={s.textLink}>See the full automation service</Link></div><dl className={s.integrationList}>
      <div><dt>Forms and email</dt><dd>Choose the trigger, expected fields and an identifier for duplicate checks. Define how attachments and incomplete submissions are handled.</dd></div>
      <div><dt>CRM and customer records</dt><dd>Confirm field ownership and create-versus-update rules. Review permission levels, subscription requirements and API limits before development.</dd></div>
      <div><dt>Accounting and operational tools</dt><dd>Start with the smallest necessary access. Treat financial changes as a separate scope with explicit validation and approval.</dd></div>
      <div><dt>People and notifications</dt><dd>Name the reviewer, escalation channel and response expectation. A notification is useful only when someone knows what to do next.</dd></div>
    </dl></div></section>
    <section className={s.worksheet} id="automation-readiness"><div className={s.wrap}><div className={s.sectionHeading}><h2>Is this the right first automation?</h2><p>Use this worksheet before requesting a larger build. Bring estimates if exact numbers are not available.</p></div><div className={s.tableScroll}><table><caption>First-workflow planning worksheet</caption><thead><tr><th scope="col">Question</th><th scope="col">What to bring</th><th scope="col">Why it affects the scope</th></tr></thead><tbody>
      <tr><th scope="row">How often does it happen?</th><td>Typical weekly volume and peak periods.</td><td>A rare task may be easier to improve manually.</td></tr>
      <tr><th scope="row">Where does work get stuck?</th><td>Time spent, missing details and rework examples.</td><td>The bottleneck may be an unclear rule rather than data entry.</td></tr>
      <tr><th scope="row">Can the tools connect?</th><td>Platform names and available integration documentation.</td><td>Access restrictions and paid tiers change what is feasible.</td></tr>
      <tr><th scope="row">Who handles an exception?</th><td>A process owner and a manual fallback.</td><td>The workflow needs a safe way to pause and recover.</td></tr>
    </tbody></table></div><p className={s.afterNote}>Compare time spent and exception rates during the pilot. Include software subscriptions, AI usage and ongoing support when deciding whether the change is worthwhile. A faster draft is not a saving if your team must spend longer checking it.</p></div></section>
    <section className={s.section}><div className={`${s.wrap} ${s.split}`}><h2>After launch, who looks after the workflow?</h2><div><p>Agree monitoring, alert handling and support hours before release. Decide who can pause the automation and how pending work moves back to a manual process. Third-party API changes and expiring credentials need an owner too.</p><p>A handover should explain the configuration, access, logs and recovery steps. Ongoing maintenance is separately scoped. We do not imply round-the-clock support or a response-time commitment unless it is written into your agreement.</p><Link href="/portfolio" className={s.textLink}>Review our published work</Link></div></div></section>
  </>;
}

export function WinnipegArchitecture() {
  return <aside className={s.architecture} aria-label="Illustrative AI application architecture"><div><span>Your people</span><strong>A focused web interface</strong><p>A question, a document or a task to review.</p></div><div className={s.architectureMiddle}><span>Your application</span><strong>Permissions · retrieval · review</strong><p>Business rules decide what the assistant can access and do.</p></div><div><span>Your systems</span><strong>Approved knowledge and connected records</strong><p>Sources stay identifiable. Updates follow an agreed path.</p></div><small>Illustrative architecture. Deployment and integrations are scoped per project.</small></aside>;
}

export function WinnipegProductSections() {
  return <>
    <section className={s.section} id="ai-software-options"><div className={s.wrap}><div className={s.sectionHeading}><h2>What should your first AI product do?</h2><p>Custom AI software development in Winnipeg can take several forms. Choose the job first, then decide whether the right answer is a small integration, a new interface or a larger application.</p></div><div className={s.productGrid}>
      <article className={s.featuredProduct}><h3>Internal knowledge assistant</h3><p>Help staff find an approved answer across a defined document collection. Show references and a route to an owner when the answer is missing. The project includes source preparation, access boundaries and a representative question set.</p><ul><li>Suitable for: repeat questions with maintained source material.</li><li>Start with: one team and one document collection.</li><li>Review: source quality, permissions and unanswered questions.</li></ul></article>
      <article><h3>Document review application</h3><p>Prepare structured information from repeatable documents. Let a reviewer compare the result with the original before accepting it. Agree which mistakes block a record from moving forward.</p></article>
      <article><h3>Customer-facing AI integration</h3><p>Answer a bounded set of questions from approved content. Give customers a clear route to your team and avoid commitments the assistant is not authorised to make.</p><Link href="/canada/moncton/ai-integrations" className={s.textLink}>Explore a bilingual chatbot scope</Link></article>
    </div></div></section>
    <section className={s.researchBand} id="build-or-buy"><div className={s.wrap}><div className={s.sectionHeading}><h2>A custom build should earn its place.</h2><p>AI consulting is useful when it helps you choose a practical path. Compare the options against the same task before committing to custom development.</p></div><div className={s.tableScroll}><table><caption>Choosing an implementation approach</caption><thead><tr><th scope="col">Approach</th><th scope="col">Consider it when</th><th scope="col">Check before choosing</th></tr></thead><tbody>
      <tr><th scope="row">An existing product</th><td>The workflow is standard and its built-in permissions fit your team.</td><td>Recurring fees, data export, actual integrations and limits.</td></tr>
      <tr><th scope="row">An integration around current tools</th><td>The tools work but one handoff is missing.</td><td>API access, field ownership and what happens when a service fails.</td></tr>
      <tr><th scope="row">Custom AI software</th><td>Users need a distinct interface, access model or review process.</td><td>Build cost, testing, maintenance and the person responsible for adoption.</td></tr>
    </tbody></table></div></div></section>
  </>;
}

export function WinnipegEvaluationSections() {
  return <>
    <section className={s.section} id="evaluation"><div className={`${s.wrap} ${s.evaluationLayout}`}><div><h2>Define “good enough”<br />before the pilot.</h2><p>An AI demo can look convincing on a few questions. A release decision needs a broader test set and agreed failure behaviour.</p></div><div className={s.evaluationRows}>
      <article><h3>Answer and source quality</h3><p>Use questions with approved reference answers. Check whether the response is useful, whether citations support it and whether the system admits when the source material does not answer the question.</p></article>
      <article><h3>Access and permitted actions</h3><p>Test different user roles with information they should and should not see. Separate finding an answer from changing a customer or operational record. Agree which actions require review.</p></article>
      <article><h3>Cost and response time</h3><p>Measure representative requests, including longer documents and peak use. Compare model usage, retrieval costs and staff review effort. A cheaper model may fit a narrow task after testing.</p></article>
      <article><h3>Adoption and handover</h3><p>Let the intended users try the pilot alongside their current process. Record confusing answers and failed tasks. Document when to use the tool, when to escalate and how an owner updates the knowledge.</p></article>
    </div></div></section>
    <section className={s.localSection} id="data-plan"><div className={`${s.wrap} ${s.split}`}><h2>Your data plan belongs in the brief.</h2><div><p>List the documents and systems the application needs, who owns them and which uses are permitted. Decide how outdated content is removed, how access is revoked and how long operational logs should be retained.</p><p>Hosting region, model services and cross-border access need explicit decisions. We document the proposed data flow before live information is connected. A Canadian audience does not automatically mean every supplier processes data in Canada.</p><p>Begin discovery with fictional or redacted examples. Confirm access and handling responsibilities before moving to a production dataset.</p></div></div></section>
    <section className={s.section} id="project-brief"><div className={s.wrap}><div className={s.sectionHeading}><h2>A useful brief can fit on one page.</h2><p>You do not need to choose a model or write a technical specification. Tell us what the user needs to complete.</p></div><div className={s.briefGrid}><div><h3>Bring the task</h3><p>Name the users, the question or document they start with and the output they need. Explain what happens today and why the current approach is difficult.</p></div><div><h3>Bring the constraints</h3><p>List current software, knowledge sources, access requirements and a budget range. Flag any procurement, deployment or review requirements early.</p></div><div><h3>Agree the first release</h3><p>Choose a small enough scope to evaluate properly. The proposal should separate discovery, development, subscriptions and ongoing improvement, with a clear handover.</p></div></div><Link href="/portfolio" className={s.textLink}>Review AzeemLab’s published software work</Link></div></section>
  </>;
}
