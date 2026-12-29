'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeLeft, fadeRight, fadeUp, viewport, EASE } from '@/lib/motion'

export function CommunitySponsorshipSection() {
  const [posterOpen, setPosterOpen] = useState(false)

  useEffect(() => {
    if (!posterOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPosterOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [posterOpen])

  return (
    <section
      id="community-sponsorship"
      className="relative bg-[#f8f9fa] border-t border-gray-200/80 pt-12 lg:pt-14 pb-16 lg:pb-20 overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
          {/* ── Left Column — Sponsorship Story & Gold Seal Card ── */}
          <motion.div
            className="lg:col-span-7"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeLeft}
          >
            <p className="flex items-center gap-2.5 text-[#1e40af] font-semibold text-[11px] uppercase tracking-[0.14em] mb-4">
              <span className="w-7 h-px bg-[#1e40af]" />
              Community &amp; Sponsorship
            </p>

            <h2 className="text-[34px] lg:text-[42px] font-extrabold text-[#0a1628] leading-[1.1] tracking-tight mb-5">
              Proud Gold Sponsor of the{' '}
              <span className="text-[#1e40af]">2027 Colour Run</span>
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mb-8">
              Protecting New Zealand goes beyond commercial sites and mobile patrols — it means
              showing up for our local communities. Atlas Security is proud to stand as an official
              Gold Sponsor of the Frankton McDonald&apos;s Colour Run/Walk in Hamilton, raising vital
              funds for Ronald McDonald House New Zealand.
            </p>

            {/* Gold Sponsor Prestige Card */}
            <div className="relative bg-[#0a1628] rounded-2xl p-6 sm:p-7 border border-white/10 shadow-[0_18px_40px_-15px_rgba(10,22,40,0.35)] overflow-hidden mb-8">
              {/* Subtle grid texture matching Atlas theme */}
              <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />
              {/* Subtle blue glow */}
              <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#1e40af] rounded-full blur-[90px] opacity-25 pointer-events-none" />

              <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6">
                {/* Gold Sponsor Seal */}
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)]">
                  <Image
                    src="/images/community/gold-sponsor-badge-2027.png"
                    alt="Gold Sponsor — Frankton McDonald's Colour Run 2027"
                    fill
                    sizes="128px"
                    className="object-contain"
                  />
                </div>

                {/* Event Summary */}
                <div className="flex-1 text-center sm:text-left">
                  <div className="inline-flex items-center gap-2 bg-[#1e40af]/25 border border-[#3b5fd9]/40 text-[#93a8f4] text-[10px] font-bold uppercase tracking-[0.14em] px-3 py-1 rounded-full mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    Official Gold Sponsor
                  </div>

                  <h3 className="text-white font-extrabold text-lg sm:text-xl tracking-tight mb-1.5">
                    Frankton McDonald&apos;s Colour Run/Walk
                  </h3>
                  <p className="text-gray-300 text-xs sm:text-sm mb-5">
                    Raising funds for{' '}
                    <span className="text-white font-semibold">Ronald McDonald House NZ</span>
                  </p>

                  {/* Event Metadata Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-left">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
                        Date &amp; Time
                      </p>
                      <p className="text-white text-xs font-bold mt-0.5">
                        10:00 AM · 28 Feb 2027
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
                        Location
                      </p>
                      <p className="text-white text-xs font-bold mt-0.5">
                        Innes Common, Hamilton Lake
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
                        Course
                      </p>
                      <p className="text-white text-xs font-bold mt-0.5">
                        2.5 km Fun Run / Walk
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://hamiltoncolourrun.co.nz"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-[#1e40af] hover:bg-[#1d3a9e] text-white font-bold text-sm px-7 py-3.5 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-[#1e40af]/30 hover:-translate-y-0.5"
              >
                Get Event Tickets
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="group-hover:translate-x-0.5 transition-transform"
                >
                  <path d="M7 17L17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              <a
                href="/images/community/colour-run-poster-2027.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-[#0a1628] border border-gray-200 hover:border-[#1e40af]/40 font-semibold text-sm px-6 py-3.5 rounded-lg transition-all duration-200 shadow-xs"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1e40af"
                  strokeWidth="2"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
                Official Event Poster (PDF)
              </a>
            </div>
          </motion.div>

          {/* ── Right Column — Official Event Poster Showcase ── */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeRight}
          >
            <div className="w-full max-w-md">
              <button
                type="button"
                onClick={() => setPosterOpen(true)}
                aria-label="Enlarge Frankton McDonald's Colour Run 2027 official event poster"
                className="group relative block w-full text-left bg-white p-2.5 rounded-2xl border border-gray-200/90 shadow-[0_22px_55px_-16px_rgba(10,22,40,0.22)] hover:shadow-[0_28px_65px_-15px_rgba(30,64,175,0.28)] hover:border-[#1e40af]/40 transition-all duration-300 cursor-zoom-in"
              >
                <div className="relative w-full aspect-[794/1123] rounded-xl overflow-hidden bg-gray-100">
                  <Image
                    src="/images/community/colour-run-poster-2027.png"
                    alt="Frankton McDonald's Colour Run/Walk 2027 poster featuring Atlas Security sponsorship"
                    fill
                    sizes="(max-width: 1024px) 90vw, 440px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />

                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-[#0a1628]/0 group-hover:bg-[#0a1628]/15 transition-colors duration-300" />

                  {/* Expand badge */}
                  <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-[#0a1628]/80 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1.5 rounded-full border border-white/15 opacity-90 group-hover:opacity-100 transition-opacity">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <polyline points="15 3 21 3 21 9" />
                      <polyline points="9 21 3 21 3 15" />
                      <line x1="21" y1="3" x2="14" y2="10" />
                      <line x1="3" y1="21" x2="10" y2="14" />
                    </svg>
                    View Poster
                  </div>
                </div>
              </button>

              <motion.p
                variants={fadeUp}
                className="text-center text-xs text-gray-500 mt-3"
              >
                Click poster to inspect full event &amp; QR ticket details
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Lightbox Modal for Full-Size Poster ── */}
      <AnimatePresence>
        {posterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setPosterOpen(false)}
            className="fixed inset-0 z-50 bg-[#05090f]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Colour Run 2027 Official Poster"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[90vh] flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setPosterOpen(false)}
                aria-label="Close poster preview"
                className="self-end mb-3 inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3.5 py-2 rounded-full border border-white/15 transition-colors cursor-pointer"
              >
                Close
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>

              <div className="relative w-full aspect-[794/1123] max-h-[82vh] bg-white rounded-2xl overflow-hidden shadow-2xl border border-white/15">
                <Image
                  src="/images/community/colour-run-poster-2027.png"
                  alt="Frankton McDonald's Colour Run/Walk 2027 Official Poster"
                  fill
                  sizes="(max-width: 768px) 95vw, 672px"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
