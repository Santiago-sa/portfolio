export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Resplandor cian (sin filtros blur: mucho más barato de pintar) */}
      <div
        className="absolute -left-52 -top-52 h-[800px] w-[800px]"
        style={{ background: "radial-gradient(closest-side, rgba(0,212,255,0.10), transparent)" }}
      />

      {/* Resplandor violeta */}
      <div
        className="absolute -right-52 top-[22%] h-[800px] w-[800px]"
        style={{ background: "radial-gradient(closest-side, rgba(124,58,237,0.10), transparent)" }}
      />

      {/* Cuadrícula */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
