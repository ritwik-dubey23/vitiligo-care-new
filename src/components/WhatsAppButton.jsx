import { buildWhatsAppUrl, CLINIC_INFO } from '../data/clinicContent.js';

export function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.78 14.07c-.24.68-1.42 1.31-1.95 1.39-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.32.02.52-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.3-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.14.46.12.63-.07.17-.19.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.14.48.22.56.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

/**
 * Centralized WhatsApp CTA component.
 * Renders only when a valid WhatsApp number is configured in CLINIC_INFO.
 */
export default function WhatsAppButton({
  label = 'Connect Directly on WhatsApp',
  message,
  variant = 'primary',
  className = '',
  showNumber = false,
}) {
  const href = buildWhatsAppUrl(message);
  if (!href) return null;

  const variantClasses =
    variant === 'hero'
      ? 'bg-[#1F6B45] hover:bg-[#195738] text-[#FFFFFF] border border-[#3C8E64]/45 shadow-[0_10px_28px_rgba(0,0,0,0.22)]'
      : variant === 'outline'
        ? 'bg-transparent border border-[#1F6B45] text-[#1F6B45] hover:bg-[#1F6B45] hover:text-[#FFFFFF]'
        : variant === 'light'
          ? 'bg-[#F5F1E9] hover:bg-[#FFFFFF] text-[#1F6B45] border border-[#D4CFC5]'
          : variant === 'footer'
            ? 'bg-[#1F6B45]/90 hover:bg-[#1F6B45] text-[#F5F1E9] border border-white/15'
            : 'bg-[#1F6B45] hover:bg-[#195738] text-[#FFFFFF]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} on WhatsApp (${CLINIC_INFO.whatsappDisplay})`}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition-all duration-300 ease-out hover:-translate-y-[1px] min-h-[46px] whitespace-nowrap ${variantClasses} ${className}`}
    >
      <WhatsAppIcon className="w-4.5 h-4.5 shrink-0" />
      <span>
        {label}
        {showNumber ? ` · ${CLINIC_INFO.whatsappDisplay}` : ''}
      </span>
    </a>
  );
}
