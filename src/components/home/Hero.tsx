'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useEnquiry } from '@/context/EnquiryContext';
import { Reveal, SplitWords } from './motion';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import Hero3DRack, { GarmentId, HeroGarmentConfig } from './Hero3DRack';

interface GarmentItem extends HeroGarmentConfig {
  shortLabel: string;
}

const GARMENTS: GarmentItem[] = [
  {
    id: 'indo-western',
    num: '01',
    label: 'Indo-Western',
    shortLabel: 'Indo-\nWestern',
    fabricNote: 'Jet Black Velvet · Hand-Set Crystal & Cutdana',
    href: '/collections?category=indo-western',
    src: '/images/hero-indowestern.png',
    restX: -1.24,
    restZ: -0.05,
    restScale: 0.84,
    worldHeight: 2.72,
  },
  {
    id: 'kurta',
    num: '02',
    label: 'Embroidered Kurta',
    shortLabel: 'Embroidered\nKurta',
    fabricNote: 'Charcoal Silk-Chanderi · Silver & Gunmetal Zari',
    href: '/collections?category=kurta',
    src: '/images/hero-kurta.png',
    restX: -0.41,
    restZ: -0.07,
    restScale: 0.85,
    worldHeight: 2.75,
  },
  {
    id: 'sherwani',
    num: '03',
    label: 'Royal Sherwani',
    shortLabel: 'Royal\nSherwani',
    fabricNote: 'Ivory Raw Silk · Antique Gold Hand-Embellishment',
    href: '/collections?category=sherwani',
    src: '/images/hero-sherwani.png',
    restX: 0.42,
    restZ: -0.09,
    restScale: 0.9,
    worldHeight: 2.9,
  },
  {
    id: 'indo-western-classic',
    num: '04',
    label: 'Classic Indo-Western',
    shortLabel: 'Classic\nIndo-Western',
    fabricNote: 'Matte Jet Black · Silver Micro-Bead & Cutdana',
    href: '/collections?category=indo-western',
    src: '/images/hero-indowestern-classic.png',
    restX: 1.25,
    restZ: -0.11,
    restScale: 0.84,
    worldHeight: 2.68,
  },
];

export default function Hero() {
  const { generateWhatsAppUrl } = useEnquiry();
  const heroRef = useRef<HTMLElement | null>(null);

  const [hoveredId, setHoveredId] = useState<GarmentId | null>(null);
  const [pinnedId, setPinnedId] = useState<GarmentId | null>(null);

  const activeId = hoveredId ?? pinnedId;

  // Smooth ambient background parallax via CSS variables
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let targetX = 0;
    let targetY = 0;
    let currX = 0;
    let currY = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      currX += (targetX - currX) * 0.08;
      currY += (targetY - currY) * 0.08;
      el.style.setProperty('--hx', currX.toFixed(4));
      el.style.setProperty('--hy', currY.toFixed(4));
      rafId = requestAnimationFrame(tick);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSelectToggle = useCallback((id: GarmentId) => {
    setPinnedId((prev) => (prev === id ? null : id));
  }, []);

  const activeGarment = GARMENTS.find((g) => g.id === activeId) ?? null;

  return (
    <section
      ref={heroRef}
      style={{
        ['--hx' as string]: '0',
        ['--hy' as string]: '0',
      }}
      className="relative isolate overflow-hidden bg-[#F7F1E8] text-[#30241F] min-h-[calc(100svh-104px)] flex items-center"
    >
      {/* Layer 1 (Deep Background): Atelier Room Photography on Right + Seamless Ivory Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
        style={{
          transform: 'translate3d(calc(var(--hx) * -14px), calc(var(--hy) * -9px), 0px) scale(1.05)',
        }}
      >
        <img
          src="/images/hero-atelier-bg.jpg"
          alt=""
          className="absolute inset-y-0 right-0 w-full lg:w-[68%] h-full object-cover object-center opacity-95"
        />
        {/* Soft editorial gradient blending the left ivory canvas into the atelier room */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #F7F1E8 0%, #F7F1E8 34%, rgba(247,241,232,0.92) 44%, rgba(247,241,232,0.34) 56%, rgba(247,241,232,0.03) 72%, rgba(247,241,232,0.12) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background: 'linear-gradient(to top, rgba(235,224,205,0.55), transparent)',
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center min-h-[calc(100svh-104px)]">
        {/* LEFT COLUMN: Editorial Headline, Copy, CTAs & Garment Selector Pill */}
        <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-center relative z-20">
          <Reveal variant="fade" className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-[#AD8A53]/70" />
            <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.28em] text-[#91703E] font-sans font-semibold">
              The Atelier • Surat
            </span>
            <span className="h-px w-8 bg-[#AD8A53]/70" />
          </Reveal>

          <SplitWords
            as="h1"
            text="Premium Men's Ethnic Embroidered Fabrics from Surat, India"
            accent={["Men's", 'Embroidered']}
            accentClassName="italic font-serif font-medium text-[#9E7E4A] lowercase tracking-normal"
            className="font-editorial text-[#520e1b] text-[2.4rem] leading-[1.06] sm:text-[3.1rem] lg:text-[3.35rem] xl:text-[3.85rem] tracking-[0.02em] uppercase"
            stagger={80}
          />

          <Reveal delay={220}>
            <p className="mt-5 text-[14px] sm:text-[15.5px] text-[#30241F]/80 leading-[1.7] max-w-[490px] font-sans">
              Surat’s finest embroidered fabrics brought to life. From intricate beaded Kurtas and
              contemporary Indo-Western wear to ceremonial Sherwanis - engineered for couturiers,
              luxury boutiques, and designers who refuse the ordinary.
            </p>
          </Reveal>

          {/* CTA Buttons */}
          <Reveal delay={340} className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href="/collections"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#520e1b] hover:bg-[#3B0913] text-[#FAF8F3] text-[11.5px] uppercase tracking-[0.18em] font-sans font-semibold transition-all duration-300 shadow-[0_12px_28px_-10px_rgba(82,14,27,0.55)] hover:shadow-[0_16px_32px_-8px_rgba(82,14,27,0.65)] hover:-translate-y-0.5"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <a
              href={generateWhatsAppUrl({ sourcePage: 'Home Hero' })}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#AD8A53]/55 bg-[#FAF8F3]/75 hover:border-[#520e1b] hover:bg-[#FAF8F3] text-[#520e1b] text-[11.5px] uppercase tracking-[0.18em] font-sans font-semibold transition-all duration-300 hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp Atelier</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#AD8A53] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>

          {/* Bottom 01 | 02 | 03 | 04 Interactive Garment Selector Pill */}
          <Reveal delay={460} className="mt-9 lg:mt-11">
            <div className="inline-grid grid-cols-2 gap-1.5 sm:gap-2 p-2 rounded-2xl bg-[#FAF8F3]/90 backdrop-blur-md border border-[#AD8A53]/25 shadow-[0_18px_40px_-18px_rgba(48,36,31,0.18)]">
              {GARMENTS.map((item) => {
                const isSelected = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => handleSelectToggle(item.id)}
                    className={`group flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-all duration-300 ${
                      isSelected
                        ? 'bg-[#520e1b]/[0.07] ring-1 ring-[#AD8A53]/45 shadow-sm'
                        : 'hover:bg-[#F1E8D9]/70'
                    }`}
                  >
                    <span className="relative w-9 h-10 rounded-lg overflow-hidden bg-[#EFE7D8] border border-[#AD8A53]/25 shrink-0 flex items-center justify-center">
                      <img
                        src={item.src}
                        alt=""
                        className="w-full h-full object-contain scale-110 transition-transform duration-300 group-hover:scale-125"
                      />
                    </span>
                    <span className="flex items-start gap-1.5">
                      <span
                        className={`text-[10px] font-sans font-semibold tracking-[0.12em] pt-0.5 ${
                          isSelected ? 'text-[#520e1b]' : 'text-[#91703E]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="text-[#AD8A53]/50 text-[10px] pt-0.5">|</span>
                      <span
                        className={`text-[10.5px] leading-[1.25] uppercase tracking-[0.12em] font-sans whitespace-pre-line ${
                          isSelected
                            ? 'text-[#520e1b] font-semibold'
                            : 'text-[#30241F]/80 font-medium'
                        }`}
                      >
                        {item.shortLabel}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* RIGHT COLUMN: Real 3D WebGL Brass Rack & Sculpted Cloth Garments */}
        <div className="lg:col-span-7 xl:col-span-7 relative h-[460px] sm:h-[540px] lg:h-[620px] xl:h-[660px] flex items-center justify-center">
          <Hero3DRack
            garments={GARMENTS}
            activeId={activeId}
            onHoverChange={setHoveredId}
            onSelectToggle={handleSelectToggle}
          />

          {/* Floating 3D Inspection Card when a garment is brought out */}
          <div
            className={`pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-3 sm:bottom-5 z-30 transition-all duration-300 ${
              activeGarment ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            {activeGarment && (
              <Link
                href={activeGarment.href}
                className="pointer-events-auto flex items-center gap-3.5 px-4 py-2.5 rounded-xl bg-[#FAF8F3]/95 backdrop-blur-md border border-[#AD8A53]/45 shadow-[0_18px_38px_-10px_rgba(48,36,31,0.35)] hover:border-[#520e1b] transition-colors"
              >
                <span className="text-[11px] font-sans font-bold tracking-[0.16em] text-[#AD8A53]">
                  {activeGarment.num}
                </span>
                <span className="h-6 w-px bg-[#AD8A53]/30" />
                <span className="min-w-0">
                  <span className="block text-[12px] uppercase tracking-[0.14em] font-sans font-semibold text-[#520e1b]">
                    {activeGarment.label}
                  </span>
                  <span className="block text-[11px] text-[#30241F]/70 font-sans truncate max-w-[230px] sm:max-w-xs">
                    {activeGarment.fabricNote}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 text-[10.5px] uppercase tracking-[0.14em] font-semibold text-[#520e1b] pl-1">
                  View
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            )}
          </div>

          {/* Bottom-Right "SURAT ATELIER • ONLINE / FABRIC ARCHIVE" Badge */}
          <div className="hidden sm:flex flex-col items-end gap-1.5 absolute bottom-2 right-0 z-20">
            <Link
              href="/collections"
              className="group px-4 py-2 rounded-lg bg-[#6D563B]/75 hover:bg-[#520e1b]/90 backdrop-blur-md border border-[#FAF8F3]/35 text-[#FAF8F3] text-right transition-all duration-300 shadow-lg"
            >
              <span className="flex items-center justify-end gap-1.5 text-[9.5px] uppercase tracking-[0.2em] text-[#FAF8F3]/85 font-sans">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E5CA94]" />
                <span>Surat Atelier • Online</span>
              </span>
              <span className="block text-[12px] uppercase tracking-[0.18em] font-sans font-semibold mt-0.5">
                Fabric Archive
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
