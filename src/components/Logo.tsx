import { useState } from 'react';

const LOGO_WEBP_PATH = "/images/logo/logo.webp";
const LOGO_PNG_PATH = "/images/logo/logo.png";

interface LogoProps {
  className?: string;
  fallbackSizeClass?: string;
  style?: React.CSSProperties;
}

export default function Logo({ className = "h-[32px] md:h-[42px]", fallbackSizeClass = "w-9 h-9 text-xs", style }: LogoProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="flex items-center justify-center p-0 m-0" id="logo-root-container">
      {!logoError ? (
        <picture className="block p-0 m-0">
          <source srcSet={LOGO_WEBP_PATH} type="image/webp" />
          <img
            src={LOGO_PNG_PATH}
            alt="Dreamy Vacations"
            width={280}
            height={159}
            decoding="async"
            fetchPriority="high"
            onError={() => setLogoError(true)}
            className={`${className} w-auto object-contain block p-0 m-0`}
            style={{
              objectFit: 'contain',
              filter: 'brightness(0) invert(1)',
              opacity: 0.90,
              ...style
            }}
            referrerPolicy="no-referrer"
            id="logo-image-element"
          />
        </picture>
      ) : (
        <div
          className={`${fallbackSizeClass} rounded bg-[#6b5b4b] flex items-center justify-center text-[#e2d7c5] font-display font-semibold select-none shadow-sm`}
          id="logo-fallback-badge"
        >
          <span>DV</span>
        </div>
      )}
    </div>
  );
}

