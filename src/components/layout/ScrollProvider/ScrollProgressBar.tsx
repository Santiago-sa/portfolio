import { useEffect, useRef } from "react";

export function ScrollProgressBar() {
  const bar = useRef<HTMLDivElement>(null);

  // Se escribe directo en el DOM con transform: sin re-renders de React en cada scroll
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = document.documentElement;
        const pct = el.scrollTop / Math.max(el.scrollHeight - el.clientHeight, 1);
        if (bar.current) bar.current.style.transform = `scaleX(${Math.min(Math.max(pct, 0), 1)})`;
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-[1100] h-[2px] bg-cyan/[0.06]">
      <div
        ref={bar}
        style={{
          height: "100%",
          width: "100%",
          transform: "scaleX(0)",
          transformOrigin: "left",
          willChange: "transform",
          background: "linear-gradient(90deg,#00d4ff 0%,#7c3aed 55%,#00ffaa 100%)",
          boxShadow: "0 0 10px rgba(0,212,255,0.55), 0 0 20px rgba(0,212,255,0.25)",
        }}
      />
    </div>
  );
}
