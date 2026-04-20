export function EnvoyNav() {
  return (
    <header className="bg-[var(--envoy-navy)] text-white">
      <div className="bg-[var(--envoy-navy-deep)] text-[var(--envoy-gold)] px-12 py-2 flex justify-between text-[10px] uppercase tracking-[2px]">
        <span>· Vol. III · Issue 47 · Wednesday, April 18, 2026 ·</span>
        <span>EN · TH · 中文 · العربية</span>
      </div>
      <div className="px-12 py-8 text-center border-b border-white/20">
        <div className="text-[11px] tracking-[8px] text-[var(--envoy-gold)] mb-2">EST · 2026</div>
        <h1 className="text-5xl font-medium tracking-[4px] leading-none">
          The Envoy <em className="text-[var(--envoy-gold)]">Global</em>
        </h1>
        <p className="italic text-sm text-white/70 mt-2 tracking-wide">
          ~ Diplomatic insights for a connected world ~
        </p>
      </div>
      <nav className="px-12 py-4 border-b-2 border-[var(--envoy-gold)] flex justify-center gap-9 text-sm uppercase tracking-[3px]">
        <a href="#">News</a>
        <a href="#">Analysis</a>
        <a href="#">Events</a>
        <a href="#">Network</a>
        <a href="#" className="text-[var(--envoy-gold)]">Consul of the Month</a>
        <a href="#">Membership</a>
      </nav>
    </header>
  );
}
