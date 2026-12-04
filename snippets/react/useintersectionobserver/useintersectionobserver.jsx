import { useEffect, useRef, useState } from "react";

export function useIntersectionObserver(options = {}) {
  const ref = useRef(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.1, ...options },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref.current, options.threshold, options.rootMargin]);

  return [ref, isIntersecting];
}

// Usage:
// const [sentinelRef, isVisible] = useIntersectionObserver();
// useEffect(() => { if (isVisible) loadMore(); }, [isVisible]);
