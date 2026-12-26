import { motion, useReducedMotion } from 'framer-motion';

export default function SkinDiagramSvg() {
  const prefersReduced = useReducedMotion();

  return (
    <figure className="bg-[#F5F1E9] border border-[#D4CFC5] rounded-2xl p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
        <h3 className="font-display text-2xl text-[#243D35]">
          Skin Layers &amp; Pigment Cells
        </h3>
        <span className="text-[11px] uppercase tracking-[0.1em] text-[#525752]">
          Educational Diagram
        </span>
      </div>

      <svg
        viewBox="0 0 680 250"
        className="w-full h-auto"
        role="img"
        aria-label="Diagram comparing typical melanocyte activity with a depigmented vitiligo area in the epidermis"
      >
        <rect x="0" y="0" width="680" height="250" rx="12" fill="#FFFFFF" stroke="#D4CFC5" />

        {/* Surface tone bar */}
        <rect x="30" y="46" width="290" height="18" rx="4" fill="#D8C8B4" />
        <rect x="320" y="46" width="210" height="18" rx="4" fill="#F5F1E9" stroke="#D4CFC5" />
        <rect x="530" y="46" width="120" height="18" rx="4" fill="#D8C8B4" />

        {/* Epidermis band */}
        <rect x="30" y="64" width="620" height="72" fill="#ECE3D7" fillOpacity="0.6" />
        <line x1="30" y1="136" x2="650" y2="136" stroke="#A8B5A0" strokeWidth="1.5" strokeDasharray="5 5" />

        {/* Dermis band */}
        <rect x="30" y="136" width="620" height="74" fill="#A8B5A0" fillOpacity="0.22" />

        {[72, 128, 184, 240, 290, 560, 616].map((cx, i) => (
          <motion.g
            key={cx}
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
          >
            <circle cx={cx} cy="126" r="10" fill="#243D35" />
            <circle cx={cx - 8} cy="96" r="3" fill="#D8C8B4" stroke="#243D35" strokeWidth="0.6" />
            <circle cx={cx + 5} cy="84" r="2.8" fill="#D8C8B4" stroke="#243D35" strokeWidth="0.6" />
            <circle cx={cx} cy="108" r="2.5" fill="#A8B5A0" />
          </motion.g>
        ))}

        <motion.g
          initial={prefersReduced ? false : { opacity: 0 }}
          whileInView={prefersReduced ? undefined : { opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          {[368, 425, 482].map((cx) => (
            <circle
              key={cx}
              cx={cx}
              cy="126"
              r="9"
              fill="#FFFFFF"
              stroke="#A8B5A0"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
          ))}
        </motion.g>

        <text x="175" y="34" textAnchor="middle" fill="#243D35" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
          Pigmented Skin
        </text>
        <text x="425" y="34" textAnchor="middle" fill="#292C29" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
          Vitiligo Patch (Reduced Melanin)
        </text>
        <text x="590" y="34" textAnchor="middle" fill="#243D35" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
          Pigmented
        </text>

        <text x="48" y="84" fill="#525752" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          EPIDERMIS
        </text>
        <text x="48" y="160" fill="#525752" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          DERMIS (SUPPORT LAYER)
        </text>

        <g transform="translate(30, 224)">
          <circle cx="8" cy="4" r="5" fill="#243D35" />
          <text x="20" y="8" fill="#525752" fontSize="11" fontFamily="DM Sans, sans-serif">
            Active melanocyte
          </text>

          <circle cx="170" cy="4" r="4" fill="#D8C8B4" stroke="#243D35" strokeWidth="0.6" />
          <text x="181" y="8" fill="#525752" fontSize="11" fontFamily="DM Sans, sans-serif">
            Melanin granules
          </text>

          <circle cx="322" cy="4" r="5" fill="#FFFFFF" stroke="#A8B5A0" strokeWidth="1.5" strokeDasharray="2 2" />
          <text x="334" y="8" fill="#525752" fontSize="11" fontFamily="DM Sans, sans-serif">
            Dormant or absent pigment cell
          </text>
        </g>
      </svg>

      <figcaption className="text-xs leading-relaxed text-[#525752] mt-4">
        Vitiligo affects pigment-producing cells (melanocytes) along the base of the upper skin
        layer. The deeper structure of the skin remains healthy and intact, and the condition is not
        contagious.
      </figcaption>
    </figure>
  );
}
