'use client';
/**
 * Hero Variant B — Pure CSS/SVG 3D Glassmorphism "AZ"
 * No external image dependency. Fully responsive.
 * Style: cobalt blue faceted glass letters + CSS city silhouette SVG.
 */
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

function CityScapeSVG() {
  return (
    <svg
      viewBox="0 0 1000 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute bottom-0 right-0 w-full h-full"
      preserveAspectRatio="xMaxYMax meet"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A3BD4" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#1A3BD4" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id="bldGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0A1628" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#1A3BD4" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      {/* CN Tower */}
      <rect x="618" y="30" width="6" height="370" fill="url(#skyGrad)" opacity="0.9" />
      <ellipse cx="621" cy="160" rx="18" ry="10" fill="#1A3BD4" opacity="0.18" />
      <rect x="614" y="27" width="14" height="6" rx="2" fill="#1A3BD4" opacity="0.3" />
      <rect x="617" y="10" width="8" height="25" rx="2" fill="#1A3BD4" opacity="0.2" />

      {/* Background buildings (lighter, farther) */}
      <rect x="430" y="200" width="45" height="200" fill="url(#skyGrad)" />
      <rect x="480" y="170" width="60" height="230" fill="url(#skyGrad)" />
      <rect x="545" y="210" width="30" height="190" fill="url(#skyGrad)" />
      <rect x="650" y="180" width="80" height="220" fill="url(#skyGrad)" />
      <rect x="735" y="160" width="55" height="240" fill="url(#skyGrad)" />
      <rect x="795" y="195" width="90" height="205" fill="url(#skyGrad)" />
      <rect x="890" y="140" width="110" height="260" fill="url(#skyGrad)" />

      {/* Foreground buildings (darker, closer) */}
      <rect x="460" y="230" width="40" height="170" fill="#1A3BD4" opacity="0.12" />
      <rect x="505" y="200" width="55" height="200" fill="#1A3BD4" opacity="0.14" />
      <rect x="560" y="220" width="30" height="180" fill="#1A3BD4" opacity="0.11" />
      <rect x="680" y="195" width="50" height="205" fill="#1A3BD4" opacity="0.13" />
      <rect x="750" y="175" width="40" height="225" fill="#1A3BD4" opacity="0.12" />
      <rect x="830" y="210" width="60" height="190" fill="#1A3BD4" opacity="0.10" />
      <rect x="900" y="170" width="100" height="230" fill="#1A3BD4" opacity="0.11" />

      {/* Window grids on taller buildings */}
      {[505, 650, 735, 890].map((x) =>
        [200, 220, 240, 260, 280, 300].map((y) =>
          [0, 10, 20].map((dx) => (
            <rect key={`${x}-${y}-${dx}`} x={x + dx} y={y} width="6" height="4" rx="1" fill="white" opacity="0.08" />
          ))
        )
      )}

      {/* Ground reflection */}
      <rect x="0" y="395" width="1000" height="5" fill="#1A3BD4" opacity="0.08" />
    </svg>
  );
}

function AZGlass() {
  return (
    <div className="relative select-none" style={{ perspective: '800px' }}>
      <motion.div
        initial={{ rotateY: -8, rotateX: 4 }}
        animate={{ rotateY: [-8, -4, -8], rotateX: [4, 2, 4] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <span
          className="font-black leading-none tracking-tighter"
          style={{
            fontSize: 'clamp(100px, 16vw, 200px)',
            fontFamily: 'var(--font-heading, sans-serif)',
            /* Layered text-shadow creates 3D extrusion effect */
            color: '#1A3BD4',
            textShadow: [
              /* Right-side extrusion faces — dark navy */
              '1px 1px 0 #0A1628cc',
              '2px 2px 0 #0A1628bb',
              '3px 3px 0 #0A1628aa',
              '4px 4px 0 #0A1628aa',
              '5px 5px 0 #0A192899',
              '6px 6px 0 #0A192888',
              '7px 7px 0 #0A192877',
              '8px 8px 0 #0A192866',
              '9px 9px 0 #0A192855',
              '10px 10px 0 #0A192844',
              '11px 11px 0 #0A192833',
              '12px 12px 0 #0A192822',
              /* Glow */
              '0 0 60px #1A3BD433',
              '0 0 120px #1A3BD422',
            ].join(', '),
            /* Glass sheen via background-clip trick */
            WebkitTextFillColor: 'transparent',
            backgroundImage:
              'linear-gradient(135deg, #5B8DF5 0%, #1A3BD4 30%, #0A1628 55%, #1A3BD4 70%, #7BA7FF 85%, #1A3BD4 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            display: 'block',
          }}
        >
          AZ
        </span>
      </motion.div>

      {/* Floor reflection */}
      <div
        aria-hidden
        className="block"
        style={{
          transform: 'scaleY(-1)',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 100%)',
          opacity: 0.15,
          marginTop: '-0.5em',
        }}
      >
        <span
          className="font-black leading-none tracking-tighter"
          style={{
            fontSize: 'clamp(100px, 16vw, 200px)',
            fontFamily: 'var(--font-heading, sans-serif)',
            color: '#1A3BD4',
            display: 'block',
            WebkitTextFillColor: 'transparent',
            backgroundImage:
              'linear-gradient(135deg, #5B8DF5 0%, #1A3BD4 40%, #0A1628 60%, #1A3BD4 80%, #7BA7FF 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
          }}
        >
          AZ
        </span>
      </div>
    </div>
  );
}

export function HeroVariantB() {
  return (
    <div
      className="relative w-full overflow-hidden rounded-[28px] min-h-[520px] flex items-center"
      style={{
        background: 'linear-gradient(135deg, #D6E4F7 0%, #BDD0F0 40%, #E8F0FB 75%, #FFFFFF 100%)',
      }}
    >
      {/* Light diagonal ray overlay */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'repeating-linear-gradient(118deg, transparent, transparent 100px, rgba(255,255,255,0.5) 101px, rgba(255,255,255,0.5) 102px)',
        }}
      />

      {/* Floor plane reflection gradient at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background:
            'linear-gradient(to top, rgba(26,59,212,0.07) 0%, transparent 100%)',
        }}
      />

      {/* City silhouette SVG */}
      <CityScapeSVG />

      {/* AZ 3D glass letters — left side */}
      <div className="absolute left-[3%] md:left-[5%] top-1/2 -translate-y-[55%] z-10">
        <AZGlass />
      </div>

      {/* Content — right side */}
      <div className="relative z-20 ml-auto w-full md:w-[48%] px-8 md:pr-12 py-16">
        <h1 className="font-heading text-3xl md:text-[42px] font-bold tracking-[-0.03em] leading-[1.07] text-[#0A1628] mb-5">
          Custom Software & AI Automation for Canada
        </h1>
        <p className="text-sm md:text-base text-[#1A3BD4]/75 leading-relaxed mb-8 font-medium max-w-sm">
          Remote delivery from Russia & Pakistan engineering hubs. Zero per-seat SaaS lock-in. 48h scoping turnaround.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/canada/regina/legacy-system-modernization"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1A3BD4] hover:bg-[#1530B0] px-6 py-3.5 text-sm font-bold text-white transition-colors shadow-sm"
          >
            <span>Explore Regina Blueprint</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-white/70 hover:bg-white px-6 py-3.5 text-sm font-semibold text-[#0A1628] transition-colors backdrop-blur-sm border border-white/60"
          >
            <span>Request 48h Proposal</span>
          </Link>
        </div>

        {/* Mini info card — like reference image */}
        <div className="mt-8 inline-flex items-start gap-3 rounded-2xl bg-white/75 backdrop-blur-sm border border-white/60 px-5 py-4 shadow-sm">
          <svg className="w-4 h-4 mt-0.5 text-[#1A3BD4] shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
          </svg>
          <div>
            <div className="text-xs font-bold text-[#0A1628]">Your reliable IT partner for digital growth</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Saskatchewan · New Brunswick · British Columbia</div>
          </div>
        </div>
      </div>
    </div>
  );
}
