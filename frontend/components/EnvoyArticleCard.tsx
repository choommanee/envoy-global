type Props = {
  region: string;
  title: string;
  excerpt: string;
  source: string;
  membersOnly?: boolean;
};

export function EnvoyArticleCard({ region, title, excerpt, source, membersOnly }: Props) {
  return (
    <article>
      <div className="text-[11px] tracking-[3px] text-[var(--envoy-gold)] font-bold">
        — {region} —
      </div>
      <h3 className="text-2xl text-[var(--envoy-navy)] font-semibold mt-2 leading-tight">
        {title}
      </h3>
      <p className="text-sm text-gray-600 mt-2 leading-relaxed">{excerpt}</p>
      <div
        className={`text-[10px] mt-3 italic ${
          membersOnly ? "text-[var(--envoy-gold)]" : "text-gray-500"
        }`}
      >
        {membersOnly ? "Insider members only · subscribe to read" : `Source: ${source} · curated by Envoy AI`}
      </div>
    </article>
  );
}
