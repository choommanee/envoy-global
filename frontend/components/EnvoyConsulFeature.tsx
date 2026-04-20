export function EnvoyConsulFeature() {
  return (
    <section className="bg-[var(--envoy-navy-deep)] px-12 py-12 grid grid-cols-[200px_1fr] gap-9 items-center border-t-4 border-[var(--envoy-gold)]">
      <div className="bg-gradient-to-br from-[var(--envoy-gold)] to-[#8a6d1c] h-60 rounded-sm" />
      <div className="text-white">
        <div className="text-[11px] tracking-[6px] text-[var(--envoy-gold)]">
          — CONSUL OF THE MONTH · APRIL 2026 —
        </div>
        <h2 className="text-4xl mt-3 font-semibold">H.E. Maria Schmidt</h2>
        <p className="italic text-base opacity-70 mt-1">
          Honorary Consul of Austria · Phuket
        </p>
        <p className="text-base leading-relaxed mt-4 opacity-85 max-w-2xl">
          &ldquo;Building cultural bridges between Austria and the Andaman coast through twenty
          years of education and arts diplomacy. The connection runs deeper than commerce...&rdquo;
        </p>
        <div className="mt-4">
          <a className="text-[var(--envoy-gold)] text-sm tracking-[2px] border-b border-[var(--envoy-gold)] pb-0.5">
            READ THE FULL FEATURE →
          </a>
        </div>
      </div>
    </section>
  );
}
