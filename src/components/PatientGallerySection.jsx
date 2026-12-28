import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Maximize2, ImageIcon } from 'lucide-react';
import ImageLightbox from './ImageLightbox.jsx';
import {
  PATIENT_GALLERY_CATEGORIES,
  PATIENT_GALLERY_ITEMS,
} from '../data/clinicContent.js';
import { EDITORIAL_EASE } from './MotionPrimitives.jsx';

const AUTO_PLAY_MS = 1500;

/**
 * Category-Based Patient & Clinical Education Gallery
 * - Smooth category filtering (All, Patient Journey, Treatment Progress, Awareness, Educational Images)
 * - Automatic category-specific slideshow advancing every 1.5s
 * - Resets to index 0 on category change; hides controls when <= 1 image
 * - Pause on desktop hover / focus, resume on leave, accessible pause/play toggle
 * - Mobile touch/swipe support
 * - Google Images-style subtle hover zoom (1.03x) + full-screen ImageLightbox
 * - Handles empty categories gracefully (Patient Journey awaits approved consented vitiligo photos)
 */
export default function PatientGallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [slideIndex, setSlideIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const prefersReduced = useReducedMotion();
  const touchStartX = useRef(null);

  const filteredImages = useMemo(() => {
    if (selectedCategory === 'all') return PATIENT_GALLERY_ITEMS;
    return PATIENT_GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Reset slideshow safely whenever category changes
  useEffect(() => {
    setSlideIndex(0);
    setLightboxIndex(null);
  }, [selectedCategory]);

  const hasMultiple = filteredImages.length > 1;
  const safeIndex = filteredImages.length > 0 ? slideIndex % filteredImages.length : 0;
  const activeSlide = filteredImages[safeIndex] || null;

  const autoPlayActive =
    hasMultiple &&
    !isHovered &&
    !userPaused &&
    !prefersReduced &&
    lightboxIndex === null;

  useEffect(() => {
    if (!autoPlayActive) return undefined;
    const timer = window.setInterval(() => {
      setSlideIndex((curr) => (curr + 1) % filteredImages.length);
    }, AUTO_PLAY_MS);
    return () => window.clearInterval(timer);
  }, [autoPlayActive, filteredImages.length]);

  const handleNext = useCallback(() => {
    if (!hasMultiple) return;
    setSlideIndex((curr) => (curr + 1) % filteredImages.length);
  }, [hasMultiple, filteredImages.length]);

  const handlePrev = useCallback(() => {
    if (!hasMultiple) return;
    setSlideIndex((curr) => (curr - 1 + filteredImages.length) % filteredImages.length);
  }, [hasMultiple, filteredImages.length]);

  function handleTouchStart(e) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsHovered(true);
  }

  function handleTouchEnd(e) {
    if (touchStartX.current !== null && hasMultiple) {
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

  function getCategoryCount(catId) {
    if (catId === 'all') return PATIENT_GALLERY_ITEMS.length;
    return PATIENT_GALLERY_ITEMS.filter((item) => item.category === catId).length;
  }

  return (
    <div className="space-y-10">
      {/* Category Filter Navigation */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 border-b border-[#D4CFC5] pb-5">
        {PATIENT_GALLERY_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          const count = getCategoryCount(cat.id);
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              aria-pressed={active}
              className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
                active
                  ? 'text-[#F5F1E9]'
                  : 'text-[#525752] hover:text-[#243D35] bg-[#F5F1E9] hover:bg-[#EAE7DF]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="patientGalleryFilterActive"
                  transition={{ duration: prefersReduced ? 0.01 : 0.28, ease: EDITORIAL_EASE }}
                  className="absolute inset-0 rounded-full bg-[#243D35]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {cat.label}
                <span
                  className={`text-[11px] tabular-nums ${
                    active ? 'text-[#D8C8B4]' : 'text-[#6D716C]'
                  }`}
                >
                  {count}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Category Content — Empty State vs Automatic Slideshow + Grid */}
      <AnimatePresence mode="wait">
        {filteredImages.length === 0 ? (
          <motion.div
            key={`empty-${selectedCategory}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.3, ease: EDITORIAL_EASE }}
            className="rounded-2xl border border-dashed border-[#A8B5A0] bg-[#F5F1E9] px-6 py-16 text-center space-y-3"
          >
            <div className="w-12 h-12 rounded-full bg-[#FFFFFF] border border-[#D4CFC5] flex items-center justify-center mx-auto text-[#243D35]">
              <ImageIcon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl font-normal text-[#243D35]">
              Consented vitiligo patient journey photos pending approval
            </h3>
            <p className="text-sm text-[#525752] max-w-xl mx-auto leading-relaxed">
              We never publish unverified images or label non-vitiligo cases as vitiligo patient
              journeys. Approved photographs with documented patient consent will appear in this
              collection once supplied.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key={`cat-${selectedCategory}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.3, ease: EDITORIAL_EASE }}
            className="space-y-12"
          >
            {/* Automatic Featured Slideshow */}
            {activeSlide && (
              <div
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onFocus={() => setIsHovered(true)}
                onBlur={() => setIsHovered(false)}
                role="region"
                aria-roledescription="carousel"
                aria-label={`${activeSlide.categoryLabel} automatic slideshow`}
                className="rounded-2xl overflow-hidden border border-[#D4CFC5] bg-[#FFFFFF] shadow-[0_14px_40px_rgba(36,61,53,0.08)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    onClick={() => setLightboxIndex(safeIndex)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open full view of ${activeSlide.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxIndex(safeIndex);
                      }
                    }}
                    className="group vc-img-zoom lg:col-span-7 relative min-h-[300px] sm:min-h-[390px] lg:min-h-[460px] flex items-center justify-center cursor-zoom-in transition-colors duration-500"
                    style={{ backgroundColor: activeSlide.tone }}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeSlide.id}
                        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.035 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                        transition={{ duration: prefersReduced ? 0.01 : 0.42, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 flex items-center justify-center p-3 sm:p-5"
                      >
                        <img
                          src={activeSlide.src}
                          alt={activeSlide.alt}
                          className="max-h-full max-w-full object-contain rounded-lg shadow-sm"
                        />
                      </motion.div>
                    </AnimatePresence>

                    <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#243D35]/85 text-[#F5F1E9] text-[11px] font-medium tracking-[0.06em] tabular-nums pointer-events-none">
                      {String(safeIndex + 1).padStart(2, '0')} /{' '}
                      {String(filteredImages.length).padStart(2, '0')}
                    </div>

                    <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#243D35]/80 text-[#F5F1E9] flex items-center justify-center pointer-events-none">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </div>

                    {hasMultiple && !prefersReduced && (
                      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#243D35]/15 z-10 pointer-events-none">
                        <motion.div
                          key={`${selectedCategory}-${safeIndex}-${autoPlayActive}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: autoPlayActive ? 1 : 0 }}
                          transition={{
                            duration: autoPlayActive ? AUTO_PLAY_MS / 1000 : 0.15,
                            ease: 'linear',
                          }}
                          style={{ transformOrigin: '0% 50%' }}
                          className="h-full bg-[#243D35]"
                        />
                      </div>
                    )}

                    {hasMultiple && (
                      <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex items-center justify-between lg:hidden z-10 pointer-events-none">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePrev();
                          }}
                          aria-label="Previous image"
                          className="pointer-events-auto w-9 h-9 rounded-full bg-[#FFFFFF]/90 text-[#243D35] border border-[#D4CFC5] shadow-md flex items-center justify-center cursor-pointer"
                        >
                          <ChevronLeft className="w-4.5 h-4.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleNext();
                          }}
                          aria-label="Next image"
                          className="pointer-events-auto w-9 h-9 rounded-full bg-[#FFFFFF]/90 text-[#243D35] border border-[#D4CFC5] shadow-md flex items-center justify-center cursor-pointer"
                        >
                          <ChevronRight className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Caption & Controls */}
                  <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-[#F5F1E9] flex flex-col justify-between">
                    <div className="space-y-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#243D35]">
                        {activeSlide.categoryLabel}
                      </p>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={activeSlide.id}
                          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                          transition={{ duration: prefersReduced ? 0.01 : 0.28, ease: EDITORIAL_EASE }}
                          className="space-y-2.5"
                        >
                          <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#243D35] leading-tight">
                            {activeSlide.title}
                          </h3>
                          <p className="text-sm leading-[1.7] text-[#525752]">
                            {activeSlide.caption}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {hasMultiple && (
                      <div className="mt-8 space-y-5">
                        {/* Pagination dots */}
                        <div className="flex flex-wrap items-center gap-2">
                          {filteredImages.map((img, idx) => {
                            const active = idx === safeIndex;
                            return (
                              <button
                                key={img.id}
                                type="button"
                                onClick={() => setSlideIndex(idx)}
                                aria-label={`Go to slide ${idx + 1}: ${img.title}`}
                                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                                  active
                                    ? 'w-8 bg-[#243D35]'
                                    : 'w-3.5 bg-[#243D35]/25 hover:bg-[#243D35]/50'
                                }`}
                              />
                            );
                          })}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-[#D4CFC5]">
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={handlePrev}
                              aria-label="Previous slide"
                              className="w-10 h-10 rounded-full border border-[#243D35]/35 text-[#243D35] flex items-center justify-center hover:bg-[#FFFFFF] transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="w-4.5 h-4.5" />
                            </button>
                            <button
                              type="button"
                              onClick={handleNext}
                              aria-label="Next slide"
                              className="w-10 h-10 rounded-full border border-[#243D35]/35 text-[#243D35] flex items-center justify-center hover:bg-[#FFFFFF] transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-4.5 h-4.5" />
                            </button>
                          </div>

                          {!prefersReduced && (
                            <button
                              type="button"
                              onClick={() => setUserPaused((p) => !p)}
                              aria-label={userPaused ? 'Resume slideshow' : 'Pause slideshow'}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#243D35] hover:text-[#1B2F28] transition-colors cursor-pointer"
                            >
                              {userPaused ? (
                                <>
                                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                                  Play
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
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Multi-Column Responsive Gallery Grid (Google Images-style hover zoom + tap-to-lightbox) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredImages.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSlideIndex(idx);
                    setLightboxIndex(idx);
                  }}
                  className="group text-left rounded-2xl overflow-hidden border border-[#D4CFC5] bg-[#FFFFFF] hover:border-[#243D35]/40 transition-colors flex flex-col cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243D35]"
                >
                  <div
                    className="vc-img-zoom relative aspect-[4/3] w-full flex items-center justify-center p-2"
                    style={{ backgroundColor: item.tone }}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading={idx < 4 ? 'eager' : 'lazy'}
                      className="max-h-full max-w-full object-contain rounded-md"
                    />
                  </div>
                  <div className="p-4 border-t border-[#EAE7DF] space-y-1 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#525752]">
                        {item.categoryLabel}
                      </p>
                      <h4 className="font-display text-lg font-normal text-[#243D35] mt-0.5 leading-snug">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-[11px] text-[#525752] pt-2">Tap to view full photograph</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ImageLightbox
        images={filteredImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => {
          setLightboxIndex(next);
          setSlideIndex(next);
        }}
      />
    </div>
  );
}
