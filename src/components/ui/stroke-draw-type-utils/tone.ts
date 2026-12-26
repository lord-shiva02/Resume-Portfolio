import { useEffect, useState } from "react";
import type { BjorkTone } from "./palette";

export function useBjorkTone(tone?: BjorkTone): BjorkTone {
  const [resolved, setResolved] = useState<BjorkTone>(() => {
    if (tone) return tone;
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark")
        ? "dark"
        : "light";
    }
    return "dark";
  });

  useEffect(() => {
    if (tone) {
      setResolved(tone);
      return;
    }
    const check = () => {
      setResolved(
        document.documentElement.classList.contains("dark") ? "dark" : "light",
      );
    };
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    return () => observer.disconnect();
  }, [tone]);

  return tone ?? resolved;
}

