'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Boxes, Clock, Palette, Ruler, Truck, Wand2 } from 'lucide-react';
import { useEnquiry } from '@/context/EnquiryContext';
import { useHomeFabrics } from './useHomeFabrics';
import { Eyebrow, Reveal, SplitWords } from './motion';
import WhatsAppIcon from '@/components/WhatsAppIcon';

const MODES = {
  ready: {
    label: 'Ready Stock',
    headline: 'In the warehouse. On its way.',
    text: 'Running catalogue designs, already embroidered and inspected. Choose a design code, confirm the metres, and we dispatch.',
    facts: [
      { icon: Ruler, k: 'Minimum order', v: '20–25 m per design' },
      { icon: Truck, k: 'Dispatch', v: '24–48 business hours' },
      { icon: Boxes, k: 'Best for', v: 'Retail restocks & fast seasons' },
    ],
    steps: ['Pick a design code', 'Confirm metres & colour', 'Packed & dispatched from Surat'],
    fallbackIds: ['red-sequin-lattice', 'purple-zari-vine', 'gold-pearl-net'],
    note: 'Hello Reewaj Fabrics, I would like to check ready-stock availability for your fabrics.',
  },
  custom: {
    label: 'Made to Order',
    headline: 'Your design. Our machines.',
    text: 'Your colours, your base fabric, your motif - or a catalogue design re-worked for your label. Sample first, then production.',
    facts: [
      { icon: Ruler, k: 'Minimum order', v: '200-250 m per design' },
      { icon: Clock, k: 'Lead time', v: '10–25 business days' },
      { icon: Palette, k: 'Customise', v: 'Colour, base, motif, placement' },
    ],
    steps: ['Share sketch or reference', 'Digitising & sample strike-off', 'Approval, then bulk production'],
    fallbackIds: ['teal-floral-applique', 'gold-pearl-geometric', 'beige-leaf-pearl'],
    note: 'Hello Reewaj Fabrics, I would like to discuss a made-to-order / custom embroidery fabric.',
  },
} as const;

type Mode = keyof typeof MODES;

export default function StockOrMade() {
  const [mode, setMode] = useState<Mode>('ready');
  const { generateWhatsAppUrl, openMadeToOrderModal } = useEnquiry();
  const { live, list, take, pick } = useHomeFabrics();
  const m = MODES[mode];
  // Ready Stock shows products marked ready stock; Made to Order shows the others (Admin → Products).
  const matching = list.filter((f) => (mode === 'ready' ? f.readyStock !== false : f.readyStock === false));
  const images = live
    ? take(3, matching.length ? matching : list)
    : m.fallbackIds.map((id) => pick(id));

  return (
    <section className="relative bg-[#F3ECE1] py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex justify-center">
            <Eyebrow>Two Ways to Order</Eyebrow>
          </div>
          <SplitWords
            text="Ready Stock & Made to Order."
            accent={['&']}
            accentClassName="italic font-serif text-[#520e1b]"
            className="font-editorial text-4xl sm:text-5xl leading-[1.1] text-[#30241F]"
          />
        </div>

        {/* Toggle */}
        <Reveal delay={200} className="mt-10 flex justify-center">
          <div role="tablist" className="relative grid grid-cols-2 p-1.5 bg-[#E8DEC8] border border-[#AD8A53]/35 rounded-full w-full max-w-md shadow-inner">
            <span
              aria-hidden
              className="absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-[#520e1b] shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.18,1)]"
              style={{ transform: mode === 'custom' ? 'translateX(100%)' : 'translateX(0)' }}
            />
            {(Object.keys(MODES) as Mode[]).map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={mode === key}
                onClick={() => setMode(key)}
                className={`relative z-10 py-3 text-[13px] sm:text-xs uppercase tracking-widest font-semibold transition-colors duration-500 ${
                  mode === key ? 'text-[#FAF8F3]' : 'text-[#30241F]/70 hover:text-[#30241F]'
                }`}
              >
                {MODES[key].label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Fanned fabric stack */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative h-[360px] sm:h-[440px] flex items-center justify-center">
              {mode === 'custom' ? (
                <div className="w-full max-w-[520px] animate-fade-up-in">
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-3">
                    {[
                      { number: '01', title: 'Brief', text: 'Share your design, base fabric and requirements.' },
                      { number: '02', title: 'Sample approval', text: 'Review the strike-off and approve the finish.' },
                      { number: '03', title: 'Production', text: 'Digitising, bulk embroidery and final dispatch.' },
                    ].map((step, i) => (
                      <React.Fragment key={step.title}>
                        {i > 0 && (
                          <div className="hidden sm:flex items-center text-[#AD8A53]" aria-hidden="true">
                            <ArrowUpRight className="w-5 h-5" />
                          </div>
                        )}
                        <div className="relative rounded-2xl border border-[#AD8A53]/35 bg-[#FAF6EE]/90 p-5 shadow-[0_18px_50px_-30px_rgba(48,36,31,0.55)]">
                          <span className="font-editorial text-sm text-[#520e1b]">{step.number}</span>
                          <h4 className="mt-3 font-editorial text-xl text-[#30241F]">{step.title}</h4>
                          <p className="mt-2 text-[13px] leading-relaxed text-[#30241F]/70">{step.text}</p>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-center gap-3 text-[#520e1b]">
                    <span className="h-px w-16 bg-[#AD8A53]/50" />
                    <Wand2 className="w-5 h-5" />
                    <span className="text-[11px] uppercase tracking-[0.22em] font-semibold">Custom development</span>
                    <span className="h-px w-16 bg-[#AD8A53]/50" />
                  </div>
                </div>
              ) : (
                <>
                  {images.map((f, i) => {
                    const rot = [-10, 4, 14][i];
                    const x = [-30, 0, 30][i];
                    return (
                      <div
                        key={`${mode}-${f.id}`}
                        className="absolute w-[52%] sm:w-[46%] aspect-[3/4] hover:!z-10"
                        style={{ transform: `translateX(${x}%) rotate(${rot}deg)`, zIndex: i }}
                      >
                        <div
                          className="w-full h-full rounded-2xl border-[6px] border-[#FAF6EE] shadow-2xl overflow-hidden animate-fade-up-in"
                          style={{ animationDelay: `${i * 120}ms` }}
                        >
                          <img
                            src={f.src}
                            alt={f.name}
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                          />
                        </div>
                      </div>
                    );
                  })}
                  <span
                    key={mode}
                    className="absolute top-2 right-2 sm:right-8 z-20 px-4 py-2 rounded-full text-[12px] uppercase tracking-widest font-semibold shadow-lg animate-fade-up-in bg-emerald-700 text-white"
                  >
                    ● In stock
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Details */}
          <div key={mode} className="lg:col-span-6 order-1 lg:order-2 animate-fade-up-in">
            <h3 className="font-editorial text-3xl sm:text-4xl text-[#30241F]">{m.headline}</h3>
            <p className="mt-4 text-sm sm:text-base text-[#30241F]/75 leading-relaxed">{m.text}</p>

            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {m.facts.map((f, i) => (
                <div
                  key={f.k}
                  className="bg-[#FAF6EE] rounded-2xl border border-[#AD8A53]/25 p-4 shadow-sm animate-fade-up-in"
                  style={{ animationDelay: `${100 + i * 90}ms` }}
                >
                  <f.icon className="w-5 h-5 text-[#520e1b]" />
                  <dt className="mt-3 text-[11px] uppercase tracking-widest text-[#30241F]/70">{f.k}</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#30241F]">{f.v}</dd>
                </div>
              ))}
            </dl>

            <ol className="mt-8 space-y-3">
              {m.steps.map((s, i) => (
                <li
                  key={s}
                  className="flex items-center gap-4 animate-fade-up-in"
                  style={{ animationDelay: `${250 + i * 90}ms` }}
                >
                  <span className="w-8 h-8 shrink-0 rounded-full border border-[#520e1b]/50 bg-[#FAF6EE] text-[#520e1b] font-editorial text-sm flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="text-sm text-[#30241F]">{s}</span>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={generateWhatsAppUrl({ sourcePage: `Home ${m.label}`, customNote: m.note })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1fb757] text-white text-[13px] uppercase tracking-widest font-semibold transition-colors shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4" />
                {mode === 'ready' ? 'Check availability' : 'Discuss a custom design'}
              </a>
              {mode === 'custom' ? (
                <button
                  type="button"
                  onClick={openMadeToOrderModal}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#AD8A53] bg-[#FAF6EE]/70 text-[#30241F] hover:bg-[#FAF6EE] text-[13px] uppercase tracking-widest font-semibold transition-colors"
                >
                  <Wand2 className="w-4 h-4 text-[#AD8A53]" /> Custom order details
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                href="/collections"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#AD8A53] bg-[#FAF6EE]/70 text-[#30241F] hover:bg-[#FAF6EE] text-[13px] uppercase tracking-widest font-semibold transition-colors"
                >
                Browse catalogue
                <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
