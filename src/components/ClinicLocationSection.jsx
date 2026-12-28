import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, ExternalLink, ArrowRight, RefreshCw } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicContent.js';

/**
 * Modular Google Maps Location Section
 * Supports three editorial layouts:
 * - variant="full"    -> /our-centres flagship location showcase
 * - variant="contact" -> /contact-us compact embedded map + directions
 * - variant="compact" -> / homepage preview linking to /our-centres
 *
 * Uses a valid interactive Google Maps Embed iframe (zoom, pan, controls).
 * Does NOT overlay decorative HTML pins on top of the embedded iframe.
 */
export default function ClinicLocationSection({ variant = 'full', className = '' }) {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  const heightClass =
    variant === 'full'
      ? 'h-[320px] sm:h-[380px] md:h-[430px] lg:h-[500px]'
      : variant === 'contact'
        ? 'h-[300px] sm:h-[340px] md:h-[380px]'
        : 'h-[310px] sm:h-[360px] md:h-[400px] lg:h-[450px]';

  function handleRetry() {
    setMapError(false);
    setMapLoaded(false);
    setIframeKey((k) => k + 1);
  }

  return (
    <div
      className={`border border-[#D4CFC5] rounded-2xl overflow-hidden bg-[#FFFFFF] shadow-[0_14px_40px_rgba(36,61,53,0.06)] ${className}`}
    >
      {/* Top Location Header / Details Bar */}
      <div
        className={`flex flex-col ${
          variant === 'contact' ? 'gap-4 p-5' : 'lg:flex-row lg:items-center justify-between gap-6 p-6 md:p-8'
        } bg-[#F5F1E9] border-b border-[#D4CFC5]`}
      >
        <div className="flex items-start gap-4 max-w-2xl">
          {/* Custom brand SVG location badge (kept inside the info panel, never faked onto the map canvas) */}
          <div
            aria-hidden="true"
            className="w-11 h-11 rounded-full bg-[#243D35] text-[#F5F1E9] flex items-center justify-center shrink-0 mt-0.5 shadow-sm"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z" />
              <circle cx="12" cy="11" r="2.2" fill="#D8C8B4" stroke="none" />
            </svg>
          </div>
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#525752]">
              Clinic Location · Ujjain
            </p>
            <h3
              className={`font-display text-[#243D35] font-normal leading-tight ${
                variant === 'contact' ? 'text-xl' : 'text-2xl md:text-3xl'
              }`}
            >
              {CLINIC_INFO.clinicName}
            </h3>
            <p className="text-sm text-[#525752] leading-relaxed">
              {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}, {CLINIC_INFO.addressCityLine}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={CLINIC_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-medium hover:bg-[#1B2F28] transition-colors min-h-[44px]"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            Get Directions
          </a>
          <a
            href={CLINIC_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#243D35]/35 text-[#243D35] text-sm font-medium hover:bg-[#FFFFFF] transition-colors min-h-[44px]"
          >
            Open in Google Maps
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          {variant === 'compact' && (
            <Link
              to="/our-centres"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#243D35] editorial-underline ml-1"
            >
              Centre Details
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {/* Interactive Map Canvas */}
      <div className={`relative w-full bg-[#EAE7DF] ${heightClass}`}>
        {/* Loading Skeleton */}
        {!mapLoaded && !mapError && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-10 vc-skeleton flex flex-col items-center justify-center gap-2 text-[#525752]"
          >
            <MapPin className="w-7 h-7 text-[#243D35]/60" strokeWidth={1.5} />
            <span className="text-xs font-medium tracking-[0.04em]">Loading interactive map...</span>
          </div>
        )}

        {mapError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-[#F5F1E9] space-y-3">
            <MapPin className="w-8 h-8 text-[#243D35]" strokeWidth={1.4} />
            <p className="font-display text-xl text-[#243D35]">Map preview couldn’t load</p>
            <p className="text-xs text-[#525752] max-w-md leading-relaxed">
              {CLINIC_INFO.fullAddress}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#243D35] text-[#243D35] text-xs font-medium hover:bg-[#FFFFFF] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Retry Map
              </button>
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#243D35] text-[#F5F1E9] text-xs font-medium hover:bg-[#1B2F28] transition-colors"
              >
                Open in Google Maps
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <iframe
            key={iframeKey}
            title="Interactive Google Map showing Dr. Prateek Tiwari clinic location at B-23, Rishi Nagar Main Shopping Complex, Ujjain, Madhya Pradesh 456010"
            src={CLINIC_INFO.googleMapsEmbedUrl}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setMapLoaded(true)}
            onError={() => setMapError(true)}
            className={`w-full h-full border-0 transition-opacity duration-500 ${
              mapLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>

      {/* Subtle Footer Meta Strip */}
      <div className="px-5 py-3 bg-[#FFFFFF] border-t border-[#EAE7DF] flex flex-wrap items-center justify-between gap-2 text-xs text-[#525752]">
        <span className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#243D35] shrink-0" aria-hidden="true" />
          In Front of Auto Stand · Rishi Nagar, Ujjain 456010
        </span>
        <span className="text-[11px] text-[#525752]">
          Interactive map — drag to pan, pinch or use controls to zoom
        </span>
      </div>
    </div>
  );
}
