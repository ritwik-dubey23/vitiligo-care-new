import { useState } from 'react';
import { ImageOff } from 'lucide-react';

export default function ClinicImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  aspectClassName = '',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#E6EAE2] text-[#243D35] px-6 py-10 text-center ${aspectClassName} ${containerClassName}`}
      >
        <ImageOff className="w-7 h-7 mb-2 text-[#525752]" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-sm font-medium text-[#243D35]">{alt}</p>
        <p className="text-xs text-[#525752] mt-1">Clinic image preview unavailable</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F5F1E9] ${aspectClassName} ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
