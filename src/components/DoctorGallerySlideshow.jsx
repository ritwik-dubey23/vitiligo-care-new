import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { doctorGalleryImages } from '../data/clinicContent.js';
import { EDITORIAL_EASE } from './MotionPrimitives.jsx';

const AUTO_PLAY_MS = 5200;

/**
 * Editorial Doctor Photography Slideshow
 * - Smooth Framer Motion crossfade + gentle directional motion
 * - Auto-play with automatic pause on hover, focus, or manual navigation
 * - Responsive aspect framing with zero face clipping or stretching
 * - Keyboard ArrowLeft / ArrowRight support
 * - Full reduced-motion support
 */
export default function DoctorGallerySlideshow() {
  const slides = doctorGalleryImages;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const containerRef = useRef(null);

  const goTo = useCallback(
    (nextIdx, dir) => {
      const wrapped = ((nextIdx % slides.length) + slides.length) % slides.length;
      setDirection(dir);
      setIndex(wrapped);
    },
    [slides.length]
  );

  const handleNext = useCallback(
    (manual = false) => {
      if (manual) setUserPaused(true);
      goTo(index + 1, 1);
    },
    [goTo, index]
  );

  const handlePrev = useCallback(
    (manual = false) => {
      if (manual) setUserPaused(true);
      goTo(index - 1, -1);
    },
    [goTo, index]
  );

  useEffect(() => {
    if (isPaused || userPaused || prefersReduced) return undefined;
    const timer = window.setInterval(() => {
      goTo(index + 1, 1);
    }, AUTO_PLAY_MS);
    return () => window.clearInterval(timer);
  }, [index, isPaused, userPaused, prefersReduced, goTo]);

  function handleKeyDown(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext(true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev(true);
    }
  }

  const activeSlide = slides[index];
  const isLandscape = activeSlide.aspectMode === 'landscape';
  const isStudio = activeSlide.aspectMode === 'studio';

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Dr. Prateek Tiwari photography gallery"
      className="rounded-2xl overflow-hidden border border-[#D4CFC5] bg-[#243D35] text-[#F5F1E9] shadow-[0_20px_50px_rgba(36,61,53,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8B5A0]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Main Photograph Stage */}
        <div
          className="lg:col-span-7 relative overflow-hidden min-h-[360px] sm:min-h-[440px] lg:min-h-[520px] flex items-center justify-center transition-colors duration-500"
          style={{ backgroundColor: activeSlide.tone }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeSlide.id}
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction > 0 ? 28 : -28, scale: 1.02 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction > 0 ? -24 : 24, scale: 0.99 }
              }
              transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <img
                src={activeSlide.src}
                alt={activeSlide.alt}
                style={{ objectPosition: activeSlide.objectPosition }}
                className={
                  isLandscape
                    ? 'w-full h-full object-cover'
                    : isStudio
                      ? 'w-full h-full object-contain pt-5 px-4 sm:px-8'
                      : 'w-full h-full object-contain sm:object-contain bg-transparent'
                }
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle index indicator on photo */}
          <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#243D35]/85 backdrop-blur-xs text-[#F5F1E9] text-[11px] font-medium tracking-[0.08em] tabular-nums">
            {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </div>

          {/* Prev / Next Overlaid Arrows on Mobile */}
          <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex items-center justify-between lg:hidden z-10 pointer-events-none">
            <button
              type="button"
              onClick={() => handlePrev(true)}
              aria-label="Previous photograph"
              className="pointer-events-auto w-10 h-10 rounded-full bg-[#FFFFFF]/90 text-[#243D35] border border-[#D4CFC5] shadow-md flex items-center justify-center hover:bg-[#FFFFFF] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleNext(true)}
              aria-label="Next photograph"
              className="pointer-events-auto w-10 h-10 rounded-full bg-[#FFFFFF]/90 text-[#243D35] border border-[#D4CFC5] shadow-md flex items-center justify-center hover:bg-[#FFFFFF] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Editorial Caption & Controls Column */}
        <div className="lg:col-span-5 p-7 sm:p-9 lg:p-11 flex flex-col justify-between bg-[#243D35]">
          <div className="space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8C8B4]">
              Gallery · Dr. Prateek Tiwari
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSlide.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                className="space-y-3"
              >
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#F5F1E9] leading-tight">
                  {activeSlide.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.7] text-[#E6EAE2]">
                  {activeSlide.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 space-y-6">
            {/* Thumbnail / Pagination Rail */}
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose gallery photograph">
              {slides.map((slide, sIdx) => {
                const active = sIdx === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`View photo ${sIdx + 1}: ${slide.title}`}
                    onClick={() => {
                      setUserPaused(true);
                      goTo(sIdx, sIdx > index ? 1 : -1);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      active ? 'w-10 bg-[#D8C8B4]' : 'w-4 bg-[#F5F1E9]/30 hover:bg-[#F5F1E9]/55'
                    }`}
                  />
                );
              })}
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-5 gap-2">
              {slides.map((slide, sIdx) => {
                const active = sIdx === index;
                return (
                  <button
                    key={`thumb-${slide.id}`}
                    type="button"
                    onClick={() => {
                      setUserPaused(true);
                      goTo(sIdx, sIdx > index ? 1 : -1);
                    }}
                    aria-label={`Select ${slide.title}`}
                    className={`aspect-square rounded-lg overflow-hidden border transition-all cursor-pointer ${
                      active
                        ? 'border-[#D8C8B4] ring-1 ring-[#D8C8B4] opacity-100'
                        : 'border-white/15 opacity-55 hover:opacity-85'
                    }`}
                    style={{ backgroundColor: slide.tone }}
                  >
                    <img
                      src={slide.src}
                      alt=""
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>

            {/* Desktop Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-white/15">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handlePrev(true)}
                  aria-label="Previous photograph"
                  className="w-10 h-10 rounded-full border border-white/30 text-[#F5F1E9] flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNext(true)}
                  aria-label="Next photograph"
                  className="w-10 h-10 rounded-full border border-white/30 text-[#F5F1E9] flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4.5 h-4.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? 'Resume slideshow autoplay' : 'Pause slideshow autoplay'}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D8C8B4] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                {userPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    Pause
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
