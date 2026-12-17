import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

// Wake only for wheel input. Leave touch, keyboard, hash links and dialogs native.
function smoothWheel() {
  let frame = 0;
  const lenis = new Lenis({
    lerp: 0.16,
    prevent: (node) => node.matches("dialog, .mobile-panel, .gallery-strip"),
    stopInertiaOnNavigate: true,
  });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (now: number) => {
    lenis.raf(now);
    frame = lenis.isScrolling === "smooth" ? requestAnimationFrame(tick) : 0;
  };
  const start = () => {
    if (frame) return;
    lenis.raf(performance.now());
    frame = requestAnimationFrame(tick);
  };
  const interrupt = () => {
    if (lenis.isScrolling === "smooth")
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
  };
  window.addEventListener("wheel", start, { passive: true, capture: true });
  window.addEventListener("keydown", interrupt);
  window.addEventListener("pointerdown", interrupt);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", start, true);
    window.removeEventListener("keydown", interrupt);
    window.removeEventListener("pointerdown", interrupt);
    lenis.destroy();
  };
}

export function mountScroll() {
  const media = gsap.matchMedia();
  media.add("(pointer: fine)", smoothWheel);
  const scene = gsap.context(() => {
    // As each project enters, its screenshot swings into the reading plane.
    for (const panel of document.querySelectorAll(".chapter-images")) {
      gsap.from(panel, {
        transformPerspective: 1250,
        rotationX: 10,
        scale: 0.93,
        y: 26,
        transformOrigin: "50% 20%",
        ease: "power2.out",
        scrollTrigger: {
          trigger: panel.parentElement ?? panel,
          start: "top bottom",
          end: "top 52%",
          scrub: true,
        },
      });
    }
  });
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.addEventListener("loadingdone", refresh);
  window.addEventListener("load", refresh);
  refresh();
  return () => {
    window.removeEventListener("load", refresh);
    document.fonts?.removeEventListener("loadingdone", refresh);
    scene.revert();
    media.revert();
  };
}
