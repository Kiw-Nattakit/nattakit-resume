import { useEffect, useRef } from 'react';

export interface SectionVisibilityOptions {
  /** สัดส่วนของ element ที่ต้องมองเห็นก่อนถือว่า visible (0–1) */
  threshold?: number;
  /** rootMargin ของ IntersectionObserver */
  rootMargin?: string;
}

/**
 * useSectionVisibility — toggle class `.is-visible` ตามการเข้า–ออก viewport
 * ใช้คู่กับ `.cyber-section-fade` ใน global.css เพื่อทำ Fade In / Fade Out
 * (ไม่ใช้ React state เพื่อเลี่ยง re-render ทั้ง section ตอน scroll)
 *
 * @example
 * const ref = useSectionVisibility<HTMLElement>();
 * return <section ref={ref} className="cyber-section-fade">...</section>;
 */
export const useSectionVisibility = <T extends HTMLElement = HTMLElement>(
  options: SectionVisibilityOptions = {},
) => {
  const { threshold = 0.12, rootMargin = '0px 0px -8% 0px' } = options;
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reduced motion หรือเบราว์เซอร์ไม่รองรับ IntersectionObserver → แสดงผลทันที
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      element.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      { threshold, rootMargin },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin]);

  return ref;
};

export default useSectionVisibility;
