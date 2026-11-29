'use client';
/**
 * Hero Variant A — Image-based (Ideogram / AI-generated)
 * Drop your generated image at /public/images/canada-hero-az.png
 * and it renders automatically.
 */
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function HeroVariantA() {
  const hasImage = false; // flip to true once you have the image at /public/images/canada-hero-az.png

  return (
    <div className="relative w-full overflow-hidden rounded-[28px] bg-[#C8D8F5] min-h-[480px] flex items-center">
      {/* Background — image or gradient placeholder */}
      {hasImage ? (
        <Image
          src="/images/canada-hero-az.png"
          alt="AZ 3D glass letters with Canadian city skyline"
          fill
          className="object-cover object-center"
          priority
        />
      ) : (
        /* Gradient placeholder that mimics the reference image palette */
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #D6E4F7 0%, #BDD0F0 35%, #E8F0FB 70%, #FFFFFF 100%)',
          }}
        >
          {/* Fake diagonal light rays */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'repeating-linear-gradient(118deg, transparent, transparent 120px, rgba(255,255,255,0.4) 121px, rgba(255,255,255,0.4) 122px)',
            }}
          />

          {/* Placeholder "AZ" text in the image palette style */}
          <div className="absolute left-[8%] top-1/2 -translate-y-1/2">
            <span
              className="font-black select-none"
              style={{
                fontSize: 'clamp(120px, 20vw, 220px)',
                lineHeight: 1,
                color: 'transparent',
                WebkitTextStroke: '3px #1A3BD4',
                textShadow:
                  '8px 8px 0 #1A3BD466, 16px 16px 0 #1A3BD422',
                fontFamily: 'var(--font-heading, sans-serif)',
              }}
            >
              AZ
            </span>
          </div>

          {/* Skyline silhouette placeholder */}
          <svg
            className="absolute right-0 bottom-0 w-[55%] opacity-20"
            viewBox="0 0 700 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMaxYMax meet"
          >
            {/* CN Tower */}
            <rect x="340" y="20" width="8" height="280" fill="#0A1628" />
            <ellipse cx="344" cy="130" rx="22" ry="14" fill="#0A1628" />
            <rect x="336" y="18" width="16" height="8" rx="2" fill="#0A1628" />
            {/* Buildings */}
            <rect x="0" y="160" width="60" height="140" fill="#0A1628" />
            <rect x="65" y="120" width="80" height="180" fill="#0A1628" />
            <rect x="150" y="140" width="50" height="160" fill="#0A1628" />
            <rect x="205" y="100" width="90" height="200" fill="#0A1628" />
            <rect x="300" y="130" width="30" height="170" fill="#0A1628" />
            <rect x="360" y="80" width="100" height="220" fill="#0A1628" />
            <rect x="465" y="110" width="70" height="190" fill="#0A1628" />
            <rect x="540" y="145" width="55" height="155" fill="#0A1628" />
            <rect x="600" y="90" width="100" height="210" fill="#0A1628" />
          </svg>

          {/* Prompt hint card */}
          <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-[320px] rounded-2xl bg-white/80 backdrop-blur-sm border border-white/60 p-4 shadow-sm">
            <p className="text-xs font-mono text-slate-500 mb-2 uppercase tracking-wider">
              📸 Image Placeholder — Variant A
            </p>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Generate with Ideogram.ai and save to{' '}
              <code className="bg-slate-100 px-1 rounded font-mono text-[10px]">
                /public/images/canada-hero-az.png
              </code>
            </p>
            <a
              href="https://ideogram.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1A3BD4] hover:underline"
            >
              Open Ideogram.ai <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

      {/* Overlay content */}
      <div className="relative z-10 container mx-auto px-6 max-w-7xl py-20">
        <div className="max-w-lg">
          <h1 className="font-heading text-4xl md:text-[52px] font-bold tracking-[-0.03em] leading-[1.06] text-[#0A1628] mb-5">
            Custom Software & AI Automation for Canada
          </h1>
          <p className="text-sm md:text-base text-[#1A3BD4]/80 leading-relaxed mb-8 font-medium">
            Remote delivery from Russia & Pakistan engineering hubs · Zero per-seat SaaS lock-in
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/canada/regina/legacy-system-modernization"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1A3BD4] hover:bg-[#1530B0] px-6 py-3.5 text-sm font-bold text-white transition-colors"
            >
              <span>Explore Regina Blueprint</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white/70 hover:bg-white px-6 py-3.5 text-sm font-semibold text-[#0A1628] transition-colors backdrop-blur-sm"
            >
              <span>48h Proposal</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
