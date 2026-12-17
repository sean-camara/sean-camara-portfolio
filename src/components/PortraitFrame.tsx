import { useEffect, useRef } from "react";

export function PortraitFrame() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    if (!surface) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let dispose: (() => void) | undefined;
    let request: AbortController | undefined;
    const enable = async () => {
      request?.abort();
      if (!motion.matches) {
        dispose?.();
        dispose = undefined;
        return;
      }
      request = new AbortController();
      const { signal } = request;
      try {
        const [{ mountFrame }, response] = await Promise.all([
          import("./goldFrame"),
          fetch("/assets/portrait-frame.bin", { signal, priority: "low" }),
        ]);
        if (!response.ok) return;
        const data = await response.arrayBuffer();
        if (!signal.aborted && motion.matches && !dispose)
          dispose = mountFrame(surface, data);
      } catch {
        // The portrait and its static frame also work without the renderer.
      }
    };
    enable();
    motion.addEventListener("change", enable);
    return () => {
      request?.abort();
      motion.removeEventListener("change", enable);
      dispose?.();
    };
  }, []);

  return (
    <div className="hero-portrait-frame">
      <div className="portrait">
        <img
          src="/assets/sean-profile.webp"
          alt="Sean John Camara in a suit, arms folded"
          width="1122"
          height="1402"
          fetchPriority="high"
        />
      </div>
      <canvas ref={canvas} inert />
    </div>
  );
}
