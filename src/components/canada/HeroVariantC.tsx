'use client';
/**
 * Hero Variant C - Dark split hero with real image on the right.
 * Image: /public/canada-hero.jpg  →  served at /canada-hero.jpg
 */
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function HeroVariantC() {
  return (
    <div className="relative w-full overflow-hidden rounded-[28px] min-h-[520px] flex items-center bg-[#111318]">

      {/* Right panel - real hero image */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-[55%] overflow-hidden rounded-r-[28px]">
        <Image
          src="/canada-hero.jpg"
          alt="AZ letters with Canadian city skyline"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Left-side gradient blend into dark section */}
        <div
          className="absolute inset-y-0 left-0 w-48 z-10"
          style={{ background: 'linear-gradient(to right, #111318, transparent)' }}
        />
        {/* Subtle bottom darkening */}
        <div
          className="absolute inset-x-0 bottom-0 h-24 z-10"
          style={{ background: 'linear-gradient(to top, #111318cc, transparent)' }}
        />
      </div>

      {/* Left content panel */}
      <div className="relative z-20 w-full md:w-[52%] px-8 md:pl-12 py-20">

        {/* Accent line label */}
        <div className="flex items-center gap-2.5 mb-6">
          <span className="h-px w-8 bg-[#E11D48]" />
          <span className="text-xs font-mono text-slate-400 tracking-widest uppercase">
            Remote Delivery · Russia and Pakistan Hubs
          </span>
        </div>

        <h1 className="font-heading text-4xl md:text-[50px] font-bold tracking-[-0.03em] leading-[1.05] text-white mb-6">
          Custom Software and AI Automation for Canada
        </h1>

        <p className="text-sm md:text-base text-slate-400 leading-relaxed max-w-md mb-9">
          We help mid-sized Canadian businesses replace spreadsheets and aging ERPs with responsive web design,
          custom AI development, and AI workflow automation. Zero per-seat SaaS lock-in.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/canada/regina/legacy-system-modernization"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FFDD2D] hover:bg-[#F5D018] px-6 py-3.5 text-sm font-bold text-[#111318] transition-colors"
          >
            <span>Explore Regina Blueprint</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors border border-white/10"
          >
            <span>Request 48h Proposal</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
