import { gsap } from "gsap";
import { useLayoutEffect } from "react";

export function useMotion() {
  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      // Leave the prerendered hero alone on slow hydration or a deep link.
      if (
        document.querySelector(".hero") &&
        !location.hash &&
        window.scrollY < 50 &&
        (import.meta.env.DEV || performance.now() < 1800)
      ) {
        gsap
          .timeline({
            defaults: { ease: "power4.out", clearProps: "transform,opacity" },
          })
          .from(".hero-role", { y: 10, opacity: 0.5, duration: 0.7 }, 0)
          .from(
            ".hero h1 > span > *",
            { yPercent: 78, rotation: 2.5, duration: 1.05, stagger: 0.12 },
            0,
          )
          .from(".portrait img", { scale: 1.085, duration: 1.65 }, 0)
          .from(
            ".hero-statement, .hero-actions, .hero-info",
            { opacity: 0.55, y: 20, duration: 0.88, stagger: 0.09 },
            0.17,
          );
      }

      let disposed = false;
      let cleanup: (() => void) | undefined;
      import("./scrollMotion")
        .then(({ mountScroll }) => {
          if (!disposed) cleanup = mountScroll();
        })
        .catch(() => {
          /* Native scrolling remains available offline. */
        });
      return () => {
        disposed = true;
        cleanup?.();
      };
    });
    return () => motion.revert();
  }, []);
}
