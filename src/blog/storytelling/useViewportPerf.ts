import { useEffect, useState, type RefObject } from 'react';

const MOBILE_MEDIA_QUERY = '(max-width: 767px)';

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(MOBILE_MEDIA_QUERY).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia(MOBILE_MEDIA_QUERY);
    const update = () => setIsMobile(mq.matches);
    update();
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  return isMobile;
}

export interface SceneViewportState {
  /** True only while the element is intersecting or just inside the viewport margin */
  isActive: boolean;
  /** Latches to true once the element comes within ~1 viewport so images load just in time */
  shouldLoad: boolean;
  /** True once the element has entered the active viewport at least once */
  hasEntered: boolean;
}

/**
 * Observes a destination scene wrapper to:
 * 1. Pause animations & unmount heavy offscreen canvases when outside the viewport (`isActive`)
 * 2. Trigger one-shot entrance motion cleanly without scroll listeners (`hasEntered`)
 * 3. Defer loading below-the-fold high-res artwork until ~1 screen before entry (`shouldLoad`)
 */
export function useSceneViewport(
  ref: RefObject<HTMLElement | null>,
  eager = false
): SceneViewportState {
  const [state, setState] = useState<SceneViewportState>(() => ({
    isActive: eager,
    shouldLoad: eager,
    hasEntered: eager,
  }));

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setState({ isActive: true, shouldLoad: true, hasEntered: true });
      return;
    }

    const activeObserver = new IntersectionObserver(
      ([entry]) => {
        const intersecting = Boolean(entry?.isIntersecting);
        setState((prev) => {
          const nextHasEntered = prev.hasEntered || intersecting;
          const nextShouldLoad = prev.shouldLoad || intersecting;
          if (
            prev.isActive === intersecting &&
            prev.hasEntered === nextHasEntered &&
            prev.shouldLoad === nextShouldLoad
          ) {
            return prev;
          }
          return {
            isActive: intersecting,
            hasEntered: nextHasEntered,
            shouldLoad: nextShouldLoad,
          };
        });
      },
      { rootMargin: '80px 0px', threshold: 0.01 }
    );

    const preloadObserver = eager
      ? null
      : new IntersectionObserver(
          ([entry]) => {
            if (entry?.isIntersecting) {
              setState((prev) => (prev.shouldLoad ? prev : { ...prev, shouldLoad: true }));
              preloadObserver?.disconnect();
            }
          },
          { rootMargin: '850px 0px', threshold: 0 }
        );

    activeObserver.observe(el);
    preloadObserver?.observe(el);

    return () => {
      activeObserver.disconnect();
      preloadObserver?.disconnect();
    };
  }, [ref, eager]);

  return state;
}
