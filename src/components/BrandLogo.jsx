const LOGO_SRC = '/assets/aistudio/Vitiligo_Care_Botanical_Emblem_506f9000.png';

/**
 * Circular cropped emblem badge using the official Vitiligo Care Botanical Emblem.
 */
export function BrandEmblem({ size = 38, variant = 'dark', className = '' }) {
  const frameClass =
    variant === 'light'
      ? 'bg-[#FFFFFF] border border-white/30'
      : 'bg-[#FFFFFF] border border-[#D4CFC5]';

  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 ${frameClass} ${className}`}
    >
      <img
        src={LOGO_SRC}
        alt="Vitiligo Care Emblem"
        className="w-[140%] h-[140%] max-w-none object-cover object-[50%_20%] mix-blend-multiply"
        loading="eager"
      />
    </span>
  );
}

/**
 * Primary brand lockup displaying the official Vitiligo Care logo image,
 * responsively scaled generously across mobile, tablet, and desktop breakpoints.
 */
export function BrandLockup({ variant = 'dark', compact = false, placement = 'header' }) {
  if (variant === 'light') {
    return (
      <span className="inline-flex items-center bg-[#FFFFFF] rounded-xl px-3.5 py-2 shadow-sm select-none">
        <img
          src={LOGO_SRC}
          alt="Vitiligo Care — Dedicated Vitiligo Care"
          className="h-20 sm:h-24 md:h-28 w-auto object-contain"
          loading="eager"
        />
      </span>
    );
  }

  if (placement === 'drawer' || compact) {
    return (
      <span className="inline-flex items-center select-none">
        <img
          src={LOGO_SRC}
          alt="Vitiligo Care — Dedicated Vitiligo Care"
          className="h-16 sm:h-[74px] w-auto object-contain mix-blend-multiply"
          loading="eager"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center select-none">
      <img
        src={LOGO_SRC}
        alt="Vitiligo Care — Dedicated Vitiligo Care"
        className="h-16 sm:h-[76px] md:h-[86px] lg:h-[96px] xl:h-[104px] w-auto object-contain mix-blend-multiply"
        loading="eager"
      />
    </span>
  );
}
