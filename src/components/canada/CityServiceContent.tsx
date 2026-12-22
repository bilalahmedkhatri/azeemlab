import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import type { CanadaCity, CityServiceAngle } from "@/lib/canada-cities";
import { serviceDeliverables, sharedFaqs } from "@/lib/canada-cities";
import { serviceBands, formatCad } from "@/lib/pricing";
import { absoluteUrl } from "@/lib/site";
import base from "@/app/canada/page.module.css";
import styles from "./CanadaRegional.module.css";
import { SeoServiceSections, seoServiceFaqs } from "./SeoServiceSections";
import {
  RegionalDelivery,
  RegionalFAQ,
  RegionalPricing,
  RegionalWorkflow,
} from "./CanadaPageSections";

export function CityServiceContent({
  city,
  angle,
}: {
  city: CanadaCity;
  angle: CityServiceAngle;
}) {
  const band =
    serviceBands.find((item) => item.slug === angle.slug) ?? serviceBands[0];
  const deliverables = serviceDeliverables[angle.slug] ?? [];
  const isSeo = angle.slug === "seo";
  const faqs = isSeo ? seoServiceFaqs(city) : [...city.faqs, ...sharedFaqs];
  const pageUrl = absoluteUrl(`/en/canada/${city.slug}/${angle.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: isSeo ? `SEO services in ${city.name}, ${city.provinceAbbr}` : `${angle.title} in ${city.name}, ${city.provinceAbbr}`,
        serviceType: angle.title,
        provider: {
          "@type": "Organization",
          name: "AzeemLab",
          url: absoluteUrl("/en"),
          email: "merceralexrusskie@gmail.com",
        },
        areaServed: {
          "@type": "City",
          name: city.name,
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: city.province,
          },
        },
        url: pageUrl,
        description: angle.outcome,
        offers: {
          "@type": "Offer",
          priceCurrency: "CAD",
          price: band.starter,
        },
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
          {
            "@type": "ListItem",
            position: 3,
            name: city.name,
            item: absoluteUrl(`/en/canada/${city.slug}`),
          },
          {
            "@type": "ListItem",
            position: 4,
            name: angle.title,
            item: pageUrl,
          },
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
          <nav
            className={`${base.breadcrumb} ${styles.serviceBreadcrumb}`}
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/canada">Canada</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/canada/${city.slug}`}>{city.name}</Link>
            <span aria-hidden="true">/</span>
            <span>{angle.title}</span>
          </nav>
          <div className={styles.heroGrid}>
            <div>
              <div className={styles.location}>
                <MapPin size={16} aria-hidden="true" />
                {city.name}, {city.provinceAbbr} · CAD pricing
              </div>
              <h1>{angle.headline}</h1>
              <p>{angle.outcome}</p>
              <div className={base.actions}>
                <Link href="/contact" className={base.primary}>
                  Get a CAD quote <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <Link href={`/canada/${city.slug}`} className={base.secondary}>
                  Back to {city.name}{" "}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <aside className={styles.factsPanel}>
              <span className={styles.factsIcon}>
                <CheckCircle2 size={34} aria-hidden="true" />
              </span>
              <div className={styles.priceNote}>Starting from</div>
              <div className={styles.heroPrice}>{formatCad(band.starter)}</div>
              <div className={styles.range}>{band.range}</div>
              <dl className={styles.serviceSummary}>
                <div>
                  <dt>Sales tax</dt>
                  <dd>
                    {city.tax} {city.taxDetail}
                  </dd>
                </div>
                <div>
                  <dt>Privacy</dt>
                  <dd>{city.privacy}</dd>
                </div>
                <div>
                  <dt>Time zone</dt>
                  <dd>{city.timezone}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>
      <section className={`${base.section} ${base.tintedSection}`}>
        <div className={base.wrap}>
          <div className={styles.split}>
            <div>
              <h2>The local problem we solve</h2>
              <p>{angle.problem}</p>
            </div>
            <div>
              <h2>What is included</h2>
              <p>
                {band.note}. Scope is confirmed in writing before work begins.
              </p>
            </div>
          </div>
          <div className={styles.includedGrid}>
            <ul className={styles.deliverables}>
              {deliverables.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          {!isSeo && <div className={styles.marketGrid}>
            {city.marketPoints.map((point) => (
              <div key={point.label} className={styles.marketCard}>
                <strong>{point.stat}</strong>
                <p>{point.label}</p>
                <small>{point.source}</small>
              </div>
            ))}
          </div>}
        </div>
      </section>
      {isSeo ? <SeoServiceSections city={city} /> : <>
        <RegionalWorkflow />
        <RegionalPricing includeCare />
        <RegionalDelivery city={city} />
      </>}
      <RegionalFAQ title={`${angle.title} FAQs for ${city.name}`} faqs={faqs} />
      <section className={base.contact}>
        <div className={base.wrap}>
          <div className={base.cta}>
            <div>
              <h2>
                Get a fixed-scope {isSeo ? "SEO" : angle.title.toLowerCase()} plan for{" "}
                {city.name}.
              </h2>
              <p>
                We review your current setup and return a written, CAD-priced
                milestone plan with agreed deliverables and review points.
              </p>
            </div>
            <div className={base.ctaActions}>
              <Link href="/contact" className={base.whiteButton}>
                Contact AzeemLab <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link href={`/canada/${city.slug}`} className={base.ctaLink}>
                All {city.name} services{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
