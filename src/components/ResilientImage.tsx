import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackBrand?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackBrand = 'SOLOMAJESTY',
  fallbackTitle = 'Atelier Archive',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFECE6] text-[#141414] p-6 text-center border border-[#E3DFD7] ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#7A5C38]"
        >
          <rect x="3" y="3" width="30" height="30" stroke="currentColor" strokeWidth="1" />
          <path d="M9 27L18 9L27 27" stroke="currentColor" strokeWidth="1" />
          <line x1="12" y1="21" x2="24" y2="21" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#5C5852]">
          {fallbackBrand}
        </span>
        <span className="mt-1 font-display text-lg text-[#141414]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
