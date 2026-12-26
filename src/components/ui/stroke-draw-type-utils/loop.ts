import { useCallback, useEffect, useRef, type RefObject } from "react";

interface UseVisibleLoopOptions {
  enabled?: boolean;
}

export function useVisibleLoop(
  ref: RefObject<HTMLElement | null>,
  frame: (dt: number) => boolean | void,
  options: UseVisibleLoopOptions = {},
) {
  const { enabled = true } = options;
  const frameRef = useRef(frame);
  frameRef.current = frame;
  const visibleRef = useRef(true);
  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const stop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const wake = useCallback(() => {
    if (rafRef.current || !enabledRef.current || !visibleRef.current) return;
    lastRef.current = performance.now();
    const tick = (now: number) => {
      rafRef.current = 0;
      if (!enabledRef.current || !visibleRef.current) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastRef.current) / 1000));
      lastRef.current = now;
      const keepGoing = frameRef.current(dt);
      if (keepGoing !== false && enabledRef.current && visibleRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) {
      stop();
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      if (entry.isIntersecting) wake();
      else stop();
    });
    io.observe(el);
    wake();
    return () => {
      io.disconnect();
      stop();
    };
  }, [ref, enabled, wake, stop]);

  return { wake, stop };
}

