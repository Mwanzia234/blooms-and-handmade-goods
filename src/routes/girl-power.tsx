import { createFileRoute } from "@tanstack/react-router";
import { Flower2, Heart } from "lucide-react";
import rose from "../assets/crochet_rose.jpg.asset.json";
import { waLink } from "../components/site-chrome";

export const Route = createFileRoute("/girl-power")({
  head: () => ({
    meta: [
      { title: "Flowers for Girl Power Campaign — Snow Crochet" },
      { name: "description", content: "Buy handmade crochet flowers that support girls in our community." },
      { property: "og:title", content: "Flowers for Girl Power Campaign — Snow Crochet" },
      { property: "og:description", content: "Buy handmade crochet flowers that support girls in our community." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GirlPower,
});

const bouquets = [
  { name: "Single Stem", price: 300, text: "One forever rose." },
  { name: "Petite Bouquet", price: 1200, text: "Five mixed blooms, wrapped." },
  { name: "Girl Power Bouquet", price: 2500, text: "Twelve stems plus a handwritten note." },
];

function GirlPower() {
  return (
    <div>
      <section className="bg-eco text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_320px]">
          <div>
          <Flower2 className="size-10" />
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold sm:text-5xl">Flowers for the Girl Power Campaign</h1>
          <p className="mt-4 max-w-2xl text-lg opacity-95">Crochet flowers that never wilt. 30% of the proceeds from every bouquet goes towards reusable menstrual kits for girls in need.</p>
          </div>
          <img src={rose.url} alt="Handmade red crochet rose" fetchPriority="high" width={320} height={427} className="w-full rounded-3xl object-cover shadow-cute" />
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-14 md:grid-cols-3">
        {bouquets.map((b) => (
          <article key={b.name} className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-cute">
            <h2 className="font-display text-2xl font-semibold">{b.name}</h2>
            <p className="mt-2 flex-1 text-muted-foreground">{b.text}</p>
            <p className="mt-5 text-2xl font-semibold text-primary">KES {b.price.toLocaleString()}</p>
            <a href={waLink(`Hi Snow Crochet! I'd like the ${b.name} for the Girl Power Campaign.`)} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
              <Heart className="size-4" /> Buy flowers
            </a>
          </article>
        ))}
      </section>
    </div>
  );
}
