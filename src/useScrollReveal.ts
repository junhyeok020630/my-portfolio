// 작성자: 최준혁
import { useEffect } from "react";
import type { RefObject } from "react";

const selectors = [
  ".hero-heading",
  ".hero-copy",
  ".section-heading",
  ".development-copy",
  ".value-item",
  ".timeline-item",
  ".skill-group",
  ".project-category",
  ".project-card",
  ".hackathon-item",
].join(", ");

export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!scope.current || !("IntersectionObserver" in window)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const targets = scope.current.querySelectorAll<HTMLElement>(selectors);
    const events = new AbortController();

    function reveal(target: HTMLElement, animate: boolean) {
      if (!target.classList.contains("reveal-pending")) return;

      observer.unobserve(target);
      target.classList.remove("reveal-pending");
      if (animate) target.classList.add("reveal-entering");
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) {
          reveal(entry.target, !reducedMotion.matches);
        }
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.01 });

    targets.forEach((target) => {
      if (target.getBoundingClientRect().top < window.innerHeight * 0.92) return;

      target.classList.add("reveal-pending");
      observer.observe(target);
      target.addEventListener("focusin", () => {
        reveal(target, false);
        target.classList.remove("reveal-entering");
      }, { signal: events.signal });
      target.addEventListener("animationend", (event) => {
        if (event.target === target) target.classList.remove("reveal-entering");
      }, { signal: events.signal });
    });

    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) {
        observer.disconnect();
        targets.forEach((target) => target.classList.remove("reveal-pending", "reveal-entering"));
      }
    }, { signal: events.signal });

    return () => {
      observer.disconnect();
      events.abort();
      targets.forEach((target) => target.classList.remove("reveal-pending", "reveal-entering"));
    };
  }, [scope]);
}
