import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives.jsx';

/**
 * Accessible Full-Screen Image Viewer / Lightbox
 * - Supports Escape, ArrowLeft, ArrowRight keys
 * - Supports mobile touch/swipe navigation
 * - Locks background page scrolling while open
 * - Preserves full undistorted photograph aspect ratio
 * - Shows only approved, non-identifying captions
 */
export default function ImageLightbox({
  images = [],
  activeIndex = null,
  onClose,
  onChangeIndex,
}) {
  const prefersReduced = useReducedMotion();
  const touchStartX = useRef(null);
  const closeBtnRef = useRef(null);
  const isOpen = activeIndex !== null && images.length > 0 && Boolean(images[activeIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  function handleTouchStart(e) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e) {
    if (touchStartX.current === null || images.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        onChangeIndex((activeIndex + 1) % images.length);
      } else {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    }
  }

  const current = isOpen ? images[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title || 'Image preview'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.24, ease: EDITORIAL_EASE }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[90] bg-[#14231E]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6 md:p-8"
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 text-[#F5F1E9] shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D8C8B4] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                {current.categoryLabel ? ` · ${current.categoryLabel}` : ''}
              </p>
              {current.title && (
                <p className="font-display text-lg sm:text-xl text-[#F5F1E9] truncate mt-0.5">
                  {current.title}
                </p>
              )}
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="w-10 h-10 rounded-full border border-white/25 bg-white/10 text-[#F5F1E9] flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
                aria-label="Previous image"
                className="hidden sm:flex absolute left-2 md:left-4 z-10 w-11 h-11 rounded-full bg-[#243D35]/90 border border-white/25 text-[#F5F1E9] items-center justify-center hover:bg-[#243D35] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={current.id || current.src}
                src={current.src}
                alt={current.alt}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.28, ease: EDITORIAL_EASE }}
                className="max-h-full max-w-full object-contain rounded-xl shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
              />
            </AnimatePresence>

            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                aria-label="Next image"
                className="hidden sm:flex absolute right-2 md:right-4 z-10 w-11 h-11 rounded-full bg-[#243D35]/90 border border-white/25 text-[#F5F1E9] items-center justify-center hover:bg-[#243D35] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Bottom Caption & Mobile Controls */}
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#E6EAE2] shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="max-w-3xl leading-relaxed">
              {current.caption || current.alt}
            </p>
            {images.length > 1 && (
              <div className="flex sm:hidden items-center justify-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
                  aria-label="Previous image"
                  className="w-10 h-10 rounded-full border border-white/25 bg-white/10 text-[#F5F1E9] flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs text-[#D8C8B4] tabular-nums">Swipe or tap</span>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                  aria-label="Next image"
                  className="w-10 h-10 rounded-full border border-white/25 bg-white/10 text-[#F5F1E9] flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
