import { useState } from 'react';
import { HeartPulse } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle = 'Aureva Healthcare · Sector 117, Mohali',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#28166D] via-[#351477] to-[#7B2CFF]/80 text-white ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 border border-[#FF35B8]/40">
          <HeartPulse className="h-6 w-6 text-[#FF35B8]" aria-hidden="true" />
        </div>
        <p className="font-display-heading text-lg font-semibold text-white">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#EADFFF]/80">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
