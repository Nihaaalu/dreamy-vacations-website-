import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getResponsiveImageSpec } from '../../lib/responsiveImages';

export interface LightboxImageItem {
  src: string;
  alt: string;
  caption?: string;
  label?: string;
}

interface PhotoLightboxProps {
  images: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export default function PhotoLightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const isOpen = activeIndex !== null && Boolean(images[activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  const current = activeIndex !== null ? images[activeIndex] : null;
  if (!isOpen || !current || activeIndex === null) {
    return null;
  }

  const currentSpec = getResponsiveImageSpec(current.src, {
    sizes: '95vw',
    minWidth: 640,
    maxWidth: 1280,
  });

  return (
    <div
      key="photo-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.label || current.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 dv-fade-in"
    >
      {/* Top Bar */}
      <div
        className="w-full max-w-5xl flex items-center justify-between gap-4 pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-xs font-mono text-[#e2d7c5]/80 tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          {current.label ? ` · ${current.label}` : ''}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photograph viewer"
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Image Stage */}
      <div
        className="relative w-full max-w-5xl flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
            aria-label="Previous photograph"
            className="hidden sm:flex absolute left-3 z-10 w-11 h-11 rounded-full bg-black/70 hover:bg-[#6b5b4b] border border-white/15 text-white items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <figure
          key={current.src + activeIndex}
          className="w-full flex flex-col items-center space-y-3 dv-lightbox-img-in"
        >
          <picture className="flex justify-center max-w-full">
            {currentSpec.webpSrcSet && (
              <source
                type="image/webp"
                srcSet={currentSpec.webpSrcSet}
                sizes={currentSpec.sizes}
              />
            )}
            <img
              src={currentSpec.fallbackSrc}
              alt={current.alt}
              width={currentSpec.width}
              height={currentSpec.height}
              decoding="async"
              className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain border border-white/10 shadow-2xl"
            />
          </picture>
          <figcaption className="text-xs sm:text-sm text-white/75 text-center max-w-2xl leading-relaxed font-light px-2">
            {current.caption || current.alt}
          </figcaption>
        </figure>

        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
            aria-label="Next photograph"
            className="hidden sm:flex absolute right-3 z-10 w-11 h-11 rounded-full bg-black/70 hover:bg-[#6b5b4b] border border-white/15 text-white items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Mobile Prev / Next Controls */}
      {images.length > 1 && (
        <div
          className="flex sm:hidden items-center gap-4 pt-4"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
            className="px-4 py-2 rounded-lg bg-white/10 text-xs text-white inline-flex items-center gap-1.5"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
            className="px-4 py-2 rounded-lg bg-white/10 text-xs text-white inline-flex items-center gap-1.5"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
