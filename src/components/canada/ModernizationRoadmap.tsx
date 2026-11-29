import React from 'react';
import Link from 'next/link';

interface RoadmapStep {
  step: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  position: 'bottom' | 'top';
}

const steps: RoadmapStep[] = [
  {
    step: 'Step 0',
    title: 'Legacy Schema & Tax Audit',
    subtitle: 'Map SQL/Sage/Access tables & 11% SK rules',
    ctaLabel: 'Book Discovery',
    href: '/contact',
    position: 'bottom',
  },
  {
    step: 'Step 1',
    title: 'Typed API Bridge',
    subtitle: 'Zero-downtime read/write wrapper',
    ctaLabel: 'See Architecture',
    href: '#architecture-matrix',
    position: 'top',
  },
  {
    step: 'Step 2',
    title: 'Cloud Portal MVP',
    subtitle: 'Fast Next.js UI for field & plant teams',
    ctaLabel: 'Book Discovery',
    href: '/contact',
    position: 'bottom',
  },
  {
    step: 'Step 3',
    title: 'Two-Way ERP & CRM Sync',
    subtitle: 'Eliminate manual double-entry',
    ctaLabel: 'See Architecture',
    href: '#architecture-matrix',
    position: 'top',
  },
  {
    step: 'Step 4',
    title: 'AI BOL & Invoice Intake',
    subtitle: 'Automated OCR + human review',
    ctaLabel: 'Book Discovery',
    href: '/contact',
    position: 'bottom',
  },
  {
    step: 'Step 5',
    title: 'QA, Training & Code Handover',
    subtitle: '100% Git ownership & CST support',
    ctaLabel: 'Book Discovery',
    href: '/contact',
    position: 'top',
  },
];

const ConcentricDot: React.FC = () => (
  <span className="relative inline-flex h-[30px] w-[30px] items-center justify-center shrink-0">
    <span className="absolute inset-0 rounded-full bg-[#FB7185]/35" />
    <span className="relative h-4 w-4 rounded-full bg-[#F43F5E]" />
  </span>
);

export const ModernizationRoadmap: React.FC = () => {
  const topSteps = steps.filter((s) => s.position === 'top');
  const bottomSteps = steps.filter((s) => s.position === 'bottom');

  return (
    <section className="py-16 px-4 sm:px-6 bg-white overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        {/* Desktop Staggered Spine Layout (Matches Tilda t396 Course Map) */}
        <div className="hidden lg:block relative pt-4 pb-8">
          {/* Top Row: Heading on left + Steps 1, 3, 5 */}
          <div className="grid grid-cols-12 gap-4 items-start mb-10">
            <div className="col-span-3 pr-4">
              <h2 className="font-heading text-4xl font-extrabold text-[#111827] leading-[1.08] tracking-tight">
                Modernization
                <br />
                roadmap at
                <br />
                AzeemLab
              </h2>
            </div>

            {topSteps.map((item) => (
              <div key={item.step} className="col-span-3 relative pt-6">
                {/* Vertical connector down to central spine */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[14px] top-[52px] bottom-[-42px] w-[2px] bg-[#CBD5E1]/70 rounded-full"
                />
                <div className="flex items-start gap-3">
                  <ConcentricDot />
                  <div>
                    <div className="text-lg font-bold text-[#111827] leading-snug">
                      {item.step}
                    </div>
                    <div className="text-sm font-bold text-[#111827] mt-1 leading-snug">
                      {item.title}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 mb-4 leading-relaxed">
                      {item.subtitle}
                    </p>
                    <Link
                      href={item.href}
                      className="inline-flex items-center justify-center rounded-lg bg-[#00999E] hover:bg-[#007F84] px-6 py-3 text-xs font-semibold text-white transition-colors"
                    >
                      {item.ctaLabel}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Central Horizontal Hairline Spine */}
          <div className="relative h-[2px] w-full bg-gradient-to-r from-[#CBD5E1]/40 via-[#CBD5E1] to-[#CBD5E1]/30 my-2" />

          {/* Bottom Row: Steps 0, 2, 4 */}
          <div className="grid grid-cols-12 gap-4 items-start mt-10">
            {bottomSteps.map((item, idx) => (
              <div
                key={item.step}
                className={`col-span-4 relative ${idx === 0 ? 'pl-2' : idx === 1 ? 'pl-4' : 'pl-6'}`}
              >
                {/* Vertical connector up to central spine */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute ${
                    idx === 0 ? 'left-[22px]' : idx === 1 ? 'left-[30px]' : 'left-[38px]'
                  } top-[-42px] h-[44px] w-[2px] bg-[#CBD5E1]/70 rounded-full`}
                />
                <div className="flex items-start gap-3">
                  <ConcentricDot />
                  <div>
                    <div className="text-lg font-bold text-[#111827] leading-snug">
                      {item.step}
                    </div>
                    <div className="text-sm font-bold text-[#111827] mt-1 leading-snug">
                      {item.title}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 mb-4 leading-relaxed max-w-[240px]">
                      {item.subtitle}
                    </p>
                    <Link
                      href={item.href}
                      className="inline-flex items-center justify-center rounded-lg bg-[#00999E] hover:bg-[#007F84] px-6 py-3 text-xs font-semibold text-white transition-colors"
                    >
                      {item.ctaLabel}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Clean 2-Column Vertical Timeline */}
        <div className="lg:hidden">
          <h2 className="font-heading text-3xl font-extrabold text-[#111827] leading-tight mb-8">
            Modernization roadmap at AzeemLab
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {steps.map((item) => (
              <div key={item.step} className="relative pl-10 border-l-2 border-[#CBD5E1]/70 pb-2">
                <div className="absolute -left-[16px] top-0">
                  <ConcentricDot />
                </div>
                <div className="text-base font-bold text-[#111827]">{item.step}</div>
                <div className="text-sm font-bold text-[#111827] mt-1">{item.title}</div>
                <p className="text-xs text-slate-600 mt-1 mb-3 leading-relaxed">{item.subtitle}</p>
                <Link
                  href={item.href}
                  className="inline-flex items-center justify-center rounded-lg bg-[#00999E] hover:bg-[#007F84] px-5 py-2.5 text-xs font-semibold text-white transition-colors"
                >
                  {item.ctaLabel}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
