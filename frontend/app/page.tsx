import { EnvoyNav } from "@/components/EnvoyNav";
import { EnvoyHero } from "@/components/EnvoyHero";
import { EnvoyArticleCard } from "@/components/EnvoyArticleCard";
import { EnvoyConsulFeature } from "@/components/EnvoyConsulFeature";

export const metadata = { title: "The Envoy Global — Diplomatic insights" };

export default function Home() {
  return (
    <main>
      <EnvoyNav />
      <EnvoyHero />
      <section className="bg-[var(--envoy-cream)] px-12 pb-12 grid grid-cols-3 gap-8 border-t border-gray-300 pt-6">
        <EnvoyArticleCard
          region="FROM ASEAN"
          title="Indonesia announces new visa program for digital nomads"
          excerpt="Jakarta opens five-year residency to high-income remote workers, pivoting from extraction-based economy..."
          source="Jakarta Post"
        />
        <EnvoyArticleCard
          region="FROM EUROPE"
          title="UK signals shift on post-Brexit trade frameworks"
          excerpt="Whitehall sources confirm renewed Foreign Office engagement on bilateral arrangements with Singapore..."
          source="Financial Times"
        />
        <EnvoyArticleCard
          region="EXCLUSIVE 🔒"
          title="Inside the new BRICS+ working group"
          excerpt="An Envoy original analysis of the closed-door procedural meetings shaping the next decade of multipolar trade..."
          source=""
          membersOnly
        />
      </section>
      <EnvoyConsulFeature />
    </main>
  );
}
