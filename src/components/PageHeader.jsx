import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from './MotionPrimitives.jsx';

export default function PageHeader({ breadcrumb, title, subtitle, kicker }) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F5F1E9] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-12 md:py-16">
      <svg
        aria-hidden="true"
        viewBox="0 0 360 220"
        className="pointer-events-none hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-[300px] lg:w-[380px] h-auto opacity-[0.3]"
        fill="none"
      >
        <path
          d="M40 185C95 90 190 65 290 110C325 126 350 145 365 162"
          stroke="#A8B5A0"
          strokeWidth="1.4"
        />
        <path
          d="M80 215C135 125 225 100 325 140C345 148 358 158 370 168"
          stroke="#243D35"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <circle cx="255" cy="70" r="24" stroke="#D8C8B4" strokeWidth="1.4" />
      </svg>

      <div className="relative max-w-7xl mx-auto">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#525752] mb-4"
          >
            <Link to="/" className="hover:text-[#243D35] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#243D35] font-medium">{breadcrumb}</span>
          </nav>
        )}

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        >
          {kicker && (
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#525752] mb-2.5">
              {kicker}
            </p>
          )}
          <h1 className="font-display text-[clamp(2.1rem,4.2vw,3.35rem)] leading-[1.1] tracking-[-0.015em] text-[#243D35] max-w-3xl">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[15px] md:text-base leading-[1.65] text-[#525752] max-w-2xl mt-4">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
