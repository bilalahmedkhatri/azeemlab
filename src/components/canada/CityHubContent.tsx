import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import type { CanadaCity } from "@/lib/canada-cities";
import { sharedFaqs } from "@/lib/canada-cities";
import { absoluteUrl } from "@/lib/site";
import base from "@/app/canada/page.module.css";
import styles from "./CanadaRegional.module.css";
import {
  RegionalDelivery,
  RegionalFAQ,
  RegionalPricing,
  RegionalWorkflow,
} from "./CanadaPageSections";

export function CityHubContent({ city }: { city: CanadaCity }) {
  const pageUrl = absoluteUrl(`/en/canada/${city.slug}`);
  const faqs = [...city.faqs, ...sharedFaqs];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${absoluteUrl("/en")}#organization`,
        name: "AzeemLab",
        url: absoluteUrl("/en"),
        email: "merceralexrusskie@gmail.com",
        description:
          "Remote-first digital agency offering web development, AI integration, automation, e-commerce, SEO and legacy modernization for Canadian businesses.",
      },
      {
        "@type": "Service",
        name: `Web development, AI integration and automation in ${city.name}, ${city.provinceAbbr}`,
        serviceType:
          "Custom Software Development, AI Integration and Web Development",
        provider: { "@id": `${absoluteUrl("/en")}#organization` },
        areaServed: {
          "@type": "City",
          name: city.name,
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: city.province,
          },
        },
        url: pageUrl,
        description: city.intro,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/en"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Canada",
            item: absoluteUrl("/en/canada"),
          },
          { "@type": "ListItem", position: 3, name: city.name, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className={`${base.page} ${styles.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className={styles.hero}>
        <div className={base.wrap}>
          <nav className={base.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/canada">Canada</Link>
            <span aria-hidden="true">/</span>
            <span>{city.name}</span>
          </nav>
          <div className={styles.heroGrid}>
            <div>
              <div className={styles.location}>
                <MapPin size={16} aria-hidden="true" />
                Canada · {city.province}
              </div>
              <h1>
                Software, AI and web development for {city.name} businesses
              </h1>
              <p>{city.intro}</p>
              <div className={base.actions}>
                <Link href="/contact" className={base.primary}>
                  Get a CAD quote <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <Link href="/canada#pricing" className={base.secondary}>
                  See pricing <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className={styles.factsPanel}>
              <span className={styles.factsIcon}>
                <MapPin size={36} aria-hidden="true" />
              </span>
              <dl className={styles.facts}>
                {[
                  { label: "Sales tax", val: city.tax, sub: city.taxDetail },
                  {
                    label: "Privacy",
                    val: city.privacy,
                    sub: "Federal + provincial",
                  },
                  {
                    label: "Population",
                    val: city.population,
                    sub: "Census metro",
                  },
                  {
                    label: "Time zone",
                    val: city.timezone,
                    sub: "Remote overlap",
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.val}</dd>
                    <small>{item.sub}</small>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className={styles.marketGrid}>
            {city.marketPoints.map((point) => (
              <div key={point.label} className={styles.marketCard}>
                <strong>{point.stat}</strong>
                <p>{point.label}</p>
                <small>{point.source}</small>
              </div>
            ))}
          </div>
          <nav className={styles.subnav} aria-label="On this page">
            <Link href="#services">
              Services <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <Link href="#workflow">
              Workflow <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <Link href="#pricing">
              See pricing <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <Link href="#delivery">
              Delivery <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>
      <section
        className={`${base.section} ${base.tintedSection}`}
        id="services"
      >
        <div className={base.wrap}>
          <div className={base.sectionHead}>
            <div>
              <h2>What we build in {city.name}</h2>
              <p>
                Local sector context · Remote delivery · Fixed-scope milestones
              </p>
            </div>
          </div>
          <div className={styles.serviceGrid}>
            {city.serviceAngles.map((angle) => (
              <Link
                key={angle.slug}
                href={`/canada/${city.slug}/${angle.slug}`}
                className={base.serviceCard}
              >
                <div className={base.cardTop}>
                  <span className={base.iconDisc}>
                    <Monitor size={28} aria-hidden="true" />
                  </span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </div>
                <h3>{angle.title}</h3>
                <p>{angle.headline}</p>
                <p className={styles.problem}>{angle.problem}</p>
                <span className={base.textLink}>
                  Explore this service{" "}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          {city.slug === "regina" && (
            <Link
              href="/canada/regina/legacy-system-modernization"
              className={base.textLink}
            >
              Legacy modernization blueprint{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>
      <RegionalWorkflow />
      <section className={base.section}>
        <div className={`${base.wrap} ${styles.split}`}>
          <div>
            <h2>Built for {city.province} tax and privacy rules</h2>
            <p>
              We configure billing, data handling and access control for the
              rules that apply in {city.name}. Requirements are documented
              before the build, so finance and privacy reviews do not become
              afterthoughts.
            </p>
          </div>
          <dl className={styles.detailList}>
            {[
              {
                icon: MapPin,
                label: "Sales tax",
                val: `${city.tax} · ${city.taxDetail}`,
              },
              { icon: ShieldCheck, label: "Privacy", val: city.privacy },
              { icon: Clock, label: "Time zone", val: city.timezone },
              { icon: CheckCircle2, label: "Languages", val: city.languages },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.label}>
                  <dt>
                    <Icon size={18} aria-hidden="true" />
                    {row.label}
                  </dt>
                  <dd>{row.val}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>
      <RegionalPricing />
      <RegionalDelivery city={city} />
      <RegionalFAQ
        title={`${city.name} frequently asked questions`}
        faqs={faqs}
      />
      <section className={base.contact}>
        <div className={base.wrap}>
          <div className={base.cta}>
            <div>
              <h2>
                Start with a fixed-scope plan for your {city.name} project.
              </h2>
              <p>
                Tell us what is slow, manual or stuck on a legacy system. We
                return a written, CAD-priced milestone plan with no seat fees.
              </p>
            </div>
            <div className={base.ctaActions}>
              <Link href="/contact" className={base.whiteButton}>
                Contact AzeemLab <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/canada" className={base.ctaLink}>
                All Canada <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
