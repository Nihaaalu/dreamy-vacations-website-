import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';

interface DeferredGoogleMapProps {
  src: string;
  title: string;
  directionsUrl: string;
  containerClassName: string;
  containerId?: string;
  iframeId?: string;
  allowFullScreen?: boolean;
  rootMargin?: string;
}

export default function DeferredGoogleMap({
  src,
  title,
  directionsUrl,
  containerClassName,
  containerId,
  iframeId,
  allowFullScreen = false,
  rootMargin = '200px 0px',
}: DeferredGoogleMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggeredRef = useRef(false);
  const [shouldMountIframe, setShouldMountIframe] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const activateMap = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setShouldMountIframe(true);
  };

  useEffect(() => {
    if (triggeredRef.current) return;

    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      activateMap();
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          activateMap();
          observer.disconnect();
        }
      },
      {
        rootMargin,
        threshold: 0.01,
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [rootMargin]);

  return (
    <div
      ref={containerRef}
      id={containerId}
      className={`${containerClassName} relative rounded-[16px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.15)]`}
    >
      {shouldMountIframe && (
        <iframe
          id={iframeId}
          title={title}
          src={src}
          width="100%"
          height="100%"
          className="w-full h-full border-0 block"
          allowFullScreen={allowFullScreen}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setIsLoaded(true)}
        />
      )}

      {!isLoaded && (
        <div
          className="absolute inset-0 bg-zinc-950 flex flex-col items-center justify-center gap-3 px-6 text-center"
          aria-live="polite"
        >
          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#e2d7c5]">
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-sub uppercase tracking-[0.18em] text-[#e2d7c5]">
              Dreamy Vacations &middot; Kushalnagar, Coorg
            </p>
            <p className="text-xs text-white/50 font-light">
              {shouldMountIframe ? 'Loading interactive map…' : 'Interactive map loads as you scroll'}
            </p>
          </div>
          {!shouldMountIframe && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={activateMap}
                className="px-4 py-2 rounded-full bg-[#6b5b4b] hover:bg-[#85725f] text-white text-[11px] font-sub font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
              >
                Load Interactive Map
              </button>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full border border-white/15 hover:bg-white/5 text-white/80 hover:text-white text-[11px] font-sub font-semibold uppercase tracking-[0.15em] transition-colors"
              >
                Open in Google Maps
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
