import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export const SECTIONS = [
  { id: "inicio", label: "Inicio" },
  { id: "about", label: "Sobre mí" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experiencia" },
  { id: "proyectos", label: "Proyectos" },
  { id: "contact", label: "Contacto" },
];

interface ScrollState {
  scrolled: boolean;
  activeSection: string;
}

const ScrollCtx = createContext<ScrollState>({ scrolled: false, activeSection: "inicio" });
// eslint-disable-next-line react-refresh/only-export-components
export const useScroll = () => useContext(ScrollCtx);

export function ScrollProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ScrollState>({ scrolled: false, activeSection: "inicio" });

  useEffect(() => {
    const observers = SECTIONS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const ob = new IntersectionObserver(
        ([e]) => e.isIntersecting && setState((s) => (s.activeSection === id ? s : { ...s, activeSection: id })),
        { threshold: 0.3 },
      );
      ob.observe(el);
      return ob;
    });

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const scrolled = window.scrollY > 40;
        // Mismo objeto = sin re-render: solo cambia al cruzar el umbral
        setState((s) => (s.scrolled === scrolled ? s : { ...s, scrolled }));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observers.forEach((o) => o?.disconnect());
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <ScrollCtx.Provider value={state}>{children}</ScrollCtx.Provider>;
}
