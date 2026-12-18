import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Plus } from "lucide-react";
import type { CanadaCity, CityFaq } from "@/lib/canada-cities";
import { packageTiers, carePlan, formatCad } from "@/lib/pricing";
import base from "@/app/canada/page.module.css";
import styles from "./CanadaRegional.module.css";
import { LiquidProcess, WorkflowScene } from "./CanadaWorkflow";

export const processSteps = [
  {
    n: "01",
    t: "Discover",
    d: "We audit your current stack, tax rules and workflow bottlenecks in a fixed-scope analysis.",
  },
  {
    n: "02",
    t: "Design",
    d: "We map data, permissions and integrations before any production code is written.",
  },
  {
    n: "03",
    t: "Develop",
    d: "We ship in two-week milestones with automated tests and a working preview each sprint.",
  },
  {
    n: "04",
    t: "Deploy",
    d: "We launch with training, documentation and full source-code handover.",
  },
];

const stages = [
  { title: "Legacy Schema & Tax Audit", description: processSteps[0].d },
  {
    title: "Typed API Bridge",
    description: "Zero-downtime read/write wrapper",
  },
  {
    title: "Cloud Portal MVP",
    description: "Fast Next.js UI for field & plant teams",
  },
  {
    title: "Two-Way ERP & CRM Sync",
    description: "Eliminate manual double-entry",
  },
  {
    title: "AI BOL & Invoice Intake",
    description: "Automated OCR + human review",
  },
  { title: "QA, Training & Code Handover", description: processSteps[3].d },
];

export function RegionalPricing({
  includeCare = false,
}: {
  includeCare?: boolean;
}) {
  return (
    <section className={`${base.section} ${base.tintedSection}`} id="pricing">
      <div className={base.wrap}>
        <div className={base.sectionHead}>
          <div>
            <h2>Starting prices in CAD</h2>
            <p>One-time, milestone-based. Final scope confirmed in writing.</p>
          </div>
          <Link href="/canada#pricing" className={base.textLink}>
            Full pricing table <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
        <div className={base.pricingGrid}>
          {packageTiers.map((tier) => (
            <div
              key={tier.name}
              className={`${base.priceCard} ${tier.featured ? base.featuredPrice : ""}`}
            >
              <div className={base.priceHeading}>
                <h3>{tier.name}</h3>
                {tier.featured && <span>Most chosen</span>}
              </div>
              <p className={base.tagline}>{tier.tagline}</p>
              <div className={base.price}>
                <span>{tier.priceLabel}</span>
                <strong>{formatCad(tier.price)}</strong>
              </div>
              <ul>
                {tier.includes.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={tier.featured ? base.primary : base.secondary}
              >
                Discuss this package{" "}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
        {includeCare && (
          <div className={styles.careStrip}>
            <div>
              <h3>{carePlan.label}</h3>
              <p>{carePlan.note}</p>
            </div>
            <strong>
              {formatCad(carePlan.price)}
              <small>/mo</small>
            </strong>
            <Link href="/contact" className={base.secondary}>
              Contact AzeemLab <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function RegionalFAQ({
  title,
  faqs,
}: {
  title: string;
  faqs: CityFaq[];
}) {
  return (
    <section className={base.section} id="faq">
      <div className={`${base.wrap} ${base.faqGrid}`}>
        <div className={base.faqIntro}>
          <div className={base.sectionHead}>
            <div>
              <h2>{title}</h2>
            </div>
          </div>
          <Link href="/contact" className={base.textLink}>
            Contact AzeemLab <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className={base.faqList}>
          {faqs.map((faq, i) => (
            <details key={faq.question} open={i === 0} className={base.faqItem}>
              <summary>
                <span>{faq.question}</span>
                <span className={base.faqToggle}>
                  <Plus size={18} aria-hidden="true" />
                </span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RegionalDelivery({ city }: { city: CanadaCity }) {
  return (
    <section className={base.section} id="delivery">
      <div className={base.wrap}>
        <div className={base.sectionHead}>
          <div>
            <h2>How we deliver in {city.name}</h2>
            <p>
              Local sector context · Remote delivery · Fixed-scope milestones
            </p>
          </div>
        </div>
        <LiquidProcess steps={processSteps} />
      </div>
    </section>
  );
}

export function RegionalWorkflow({
  architectureLink = false,
}: {
  architectureLink?: boolean;
}) {
  return (
    <section
      className={`${base.section} ${styles.workflowSection}`}
      id="workflow"
    >
      <div className={base.wrap}>
        <div className={base.sectionHead}>
          <div>
            <h2>Connected systems. Clear workflows.</h2>
            <p>
              We map data, permissions and integrations before any production
              code is written.
            </p>
          </div>
        </div>
        <div className={styles.workflowGrid}>
          <WorkflowScene />
          <div className={styles.workflowCopy}>
            <ol>
              {stages.map((stage, i) => (
                <li key={stage.title}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{stage.title}</h3>
                    <p>{stage.description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link
              href={architectureLink ? "#architecture-matrix" : "/contact"}
              className={base.secondary}
            >
              {architectureLink ? "See Architecture" : "Book Discovery"}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
