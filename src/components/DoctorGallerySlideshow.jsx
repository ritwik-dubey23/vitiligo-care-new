import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Maximize2 } from 'lucide-react';
import ImageLightbox from './ImageLightbox.jsx';
import { doctorGalleryImages } from '../data/clinicContent.js';
import { EDITORIAL_EASE } from './MotionPrimitives.jsx';

const AUTO_PLAY_MS = 1500;

/**
 * Editorial Doctor Photography Automatic Slideshow
 * - Auto-advances every 1.5 seconds with smooth fade + subtle scale transition
 * - Pauses on desktop hover / focus; resumes when pointer leaves
 * - Mobile touch/swipe support
 * - Manual prev/next controls, pagination dots, thumbnails, accessible pause/play
 * - Subtle Google Images-style hover zoom + click-to-open Lightbox viewer
 * - Respects prefers-reduced-motion (disables autoplay, keeps manual navigation)
 */
export default function DoctorGallerySlideshow() {
  const slides = doctorGalleryImages;
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const prefersReduced = useReducedMotion();
  const touchStartX = useRef(null);

  const goTo = useCallback(
    (nextIdx) => {
      const wrapped = ((nextIdx % slides.length) + slides.length) % slides.length;
      setIndex(wrapped);
    },
    [slides.length]
  );

  const handleNext = useCallback(() => {
    goTo(index + 1);
  }, [goTo, index]);

  const handlePrev = useCallback(() => {
    goTo(index - 1);
  }, [goTo, index]);

  const autoPlayActive = !isHovered && !userPaused && !prefersReduced && lightboxIndex === null && slides.length > 1;

  useEffect(() => {
    if (!autoPlayActive) return undefined;
    const timer = window.setInterval(() => {
      setIndex((curr) => (curr + 1) % slides.length);
    }, AUTO_PLAY_MS);
    return () => window.clearInterval(timer);
  }, [autoPlayActive, slides.length]);

  function handleKeyDown(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  }

  function handleTouchStart(e) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsHovered(true);
  }

  function handleTouchEnd(e) {
    if (touchStartX.current !== null) {
      const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
      const delta = endX - touchStartX.current;
      touchStartX.current = null;
      if (Math.abs(delta) > 42) {
        if (delta < 0) handleNext();
        else handlePrev();
      }
    }
    setIsHovered(false);
  }

  const activeSlide = slides[index];
  const isLandscape = activeSlide.aspectMode === 'landscape';
  const isStudio = activeSlide.aspectMode === 'studio';

  return (
    <>
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        role="region"
        aria-roledescription="carousel"
        aria-label="Dr. Prateek Tiwari automatic photography slideshow"
        className="rounded-2xl overflow-hidden border border-[#D4CFC5] bg-[#243D35] text-[#F5F1E9] shadow-[0_20px_50px_rgba(36,61,53,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8B5A0]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Main Photograph Stage */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={() => setLightboxIndex(index)}
            role="button"
            tabIndex={0}
            aria-label={`Open full view of ${activeSlide.title}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightboxIndex(index);
              }
            }}
            className="group vc-img-zoom lg:col-span-7 relative overflow-hidden min-h-[360px] sm:min-h-[450px] lg:min-h-[540px] flex items-center justify-center transition-colors duration-500 cursor-zoom-in"
            style={{ backgroundColor: activeSlide.tone }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSlide.id}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.04 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.98 }
                }
                transition={{ duration: prefersReduced ? 0.01 : 0.45, ease: EDITORIAL_EASE }}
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
                        : 'w-full h-full object-contain'
                  }
                />
              </motion.div>
            </AnimatePresence>

            {/* Index indicator */}
            <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#243D35]/85 backdrop-blur-xs text-[#F5F1E9] text-[11px] font-medium tracking-[0.08em] tabular-nums pointer-events-none">
              {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </div>

            {/* Expand button cue */}
            <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#243D35]/80 text-[#F5F1E9] flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity pointer-events-none">
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            </div>

            {/* Subtle Auto-Advance Progress Line */}
            {!prefersReduced && (
              <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#243D35]/20 z-10 pointer-events-none">
                <motion.div
                  key={`${index}-${autoPlayActive}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: autoPlayActive ? 1 : 0 }}
                  transition={{
                    duration: autoPlayActive ? AUTO_PLAY_MS / 1000 : 0.15,
                    ease: 'linear',
                  }}
                  style={{ transformOrigin: '0% 50%' }}
                  className="h-full bg-[#D8C8B4]"
                />
              </div>
            )}

            {/* Mobile Overlaid Prev / Next Arrows */}
            <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex items-center justify-between lg:hidden z-10 pointer-events-none">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous doctor photograph"
                className="pointer-events-auto w-10 h-10 rounded-full bg-[#FFFFFF]/90 text-[#243D35] border border-[#D4CFC5] shadow-md flex items-center justify-center hover:bg-[#FFFFFF] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next doctor photograph"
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
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.3, ease: EDITORIAL_EASE }}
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
              <p className="text-xs text-[#A8B5A0]">
                Tap photograph to open full-screen viewer. Hover pauses slideshow.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              {/* Pagination Indicators */}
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
                      onClick={() => goTo(sIdx)}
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
                      onClick={() => goTo(sIdx)}
                      aria-label={`Select ${slide.title}`}
                      className={`vc-img-zoom aspect-square rounded-lg overflow-hidden border transition-all cursor-pointer ${
                        active
                          ? 'border-[#D8C8B4] ring-1 ring-[#D8C8B4] opacity-100'
                          : 'border-white/15 opacity-55 hover:opacity-85'
                      }`}
                      style={{ backgroundColor: slide.tone }}
                    >
                      <img
                        src={slide.src}
                        alt=""
                        loading="lazy"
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
                    onClick={handlePrev}
                    aria-label="Previous photograph"
                    className="w-10 h-10 rounded-full border border-white/30 text-[#F5F1E9] flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4.5 h-4.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photograph"
                    className="w-10 h-10 rounded-full border border-white/30 text-[#F5F1E9] flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4.5 h-4.5" />
                  </button>
                </div>

                {!prefersReduced && (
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
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox
        images={slides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => {
          setLightboxIndex(next);
          setIndex(next);
        }}
      />
    </>
  );
}
