import React from 'react';
import type { Metadata } from 'next';
import { HeroVariantA } from '@/components/canada/HeroVariantA';
import { HeroVariantB } from '@/components/canada/HeroVariantB';
import { HeroVariantC } from '@/components/canada/HeroVariantC';

export const metadata: Metadata = {
  title: 'Hero Variant Preview — Internal | AzeemLab',
  robots: { index: false, follow: false },
};

const variants = [
  {
    id: 'A',
    label: 'Variant A — Image-Based (Ideogram Slot)',
    desc: 'Blue gradient + CSS AZ outline + SVG skyline silhouette. Swaps to real AI-generated image once you place it at /public/images/canada-hero-az.png',
    color: '#1A3BD4',
    component: <HeroVariantA />,
  },
  {
    id: 'B',
    label: 'Variant B — Pure CSS 3D Glass "AZ"',
    desc: 'No image dependency. Framer Motion slow tilt on AZ letters. Blue gradient glassmorphism text + SVG city skyline with CN Tower.',
    color: '#00999E',
    component: <HeroVariantB />,
  },
  {
    id: 'C',
    label: 'Variant C — Dark Left Panel + Image Slot Right',
    desc: 'Dark Kontur/Selectel split: dark content left, image (or placeholder AZ) right. Compliance console snippet built in. Drop image at /public/images/canada-hero-az.png to activate.',
    color: '#E11D48',
    component: <HeroVariantC />,
  },
];

export default function HeroPreviewPage() {
  return (
    <div className="min-h-screen bg-[#F0F2F5] py-16 px-4 md:px-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-14">
        <div className="rounded-2xl bg-[#111318] text-white px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-slate-400 uppercase tracking-widest mb-1">Internal Preview · Not Indexed</div>
            <h1 className="text-2xl font-bold">Canada Hero — 3 Variants</h1>
            <p className="text-sm text-slate-400 mt-1">
              Review all three options below. Tell AzeemLab which variant to activate on <code className="text-[#FFDD2D]">/en/canada</code>.
            </p>
          </div>
          <div className="font-mono text-xs text-slate-500 shrink-0">
            <div>Variant A → Ideogram image slot</div>
            <div>Variant B → Pure CSS 3D glass</div>
            <div>Variant C → Dark split + image slot</div>
          </div>
        </div>
      </div>

      {/* Variants */}
      <div className="max-w-7xl mx-auto space-y-16">
        {variants.map((v) => (
          <section key={v.id}>
            {/* Label bar */}
            <div className="flex items-start gap-4 mb-5">
              <span
                className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-black text-white text-lg"
                style={{ background: v.color }}
              >
                {v.id}
              </span>
              <div>
                <h2 className="text-lg font-bold text-[#111318]">{v.label}</h2>
                <p className="text-sm text-slate-500 mt-0.5 max-w-2xl">{v.desc}</p>
              </div>
            </div>

            {/* Hero preview */}
            <div className="rounded-[32px] overflow-hidden shadow-sm border border-slate-200">
              {v.component}
            </div>
          </section>
        ))}
      </div>

      {/* Footer note */}
      <div className="max-w-7xl mx-auto mt-16 rounded-2xl bg-white border border-slate-200 px-8 py-6">
        <p className="text-sm text-slate-600">
          <strong className="text-[#111318]">How to activate your chosen variant:</strong> Tell the agent{' '}
          <em>"Variant B activate karo"</em> (or A/C). The agent will swap the{' '}
          <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-mono">&lt;HeroVariant*&gt;</code> component
          into <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-mono">src/app/canada/page.tsx</code> and
          remove the others.
          <br /><br />
          <strong className="text-[#111318]">For image variants (A or C):</strong> Generate your image at{' '}
          <a href="https://ideogram.ai" target="_blank" rel="noopener noreferrer" className="text-[#1A3BD4] underline">ideogram.ai</a>
          {' '}and save to <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-mono">/public/images/canada-hero-az.png</code>.
          The component will automatically use it.
        </p>
      </div>
    </div>
  );
}
