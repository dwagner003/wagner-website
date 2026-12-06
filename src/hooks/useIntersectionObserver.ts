import { useEffect, useRef, useState } from 'react';

// Start revealing a section shortly before it scrolls into view, so fast scrolling or
// jumping via nav links never lands on content that is still faded out.
const DEFAULT_ROOT_MARGIN = '0px 0px 200px 0px';

export function useIntersectionObserver(threshold = 0, rootMargin = DEFAULT_ROOT_MARGIN) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, isVisible };
}
