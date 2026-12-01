import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { waLink } from "../components/site-chrome";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Handmade Products — Snow Crochet" },
      { name: "description", content: "Handmade crochet products made from recycled textiles. Order on WhatsApp." },
      { property: "og:title", content: "Shop Handmade Products — Snow Crochet" },
      { property: "og:description", content: "Handmade crochet products made from recycled textiles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Shop,
});

const products = [
  { name: "Cosy Cream Scarf", price: 1800, maker: "Amani W." },
  { name: "Market Tote Bag", price: 2200, maker: "Grace A." },
  { name: "Bunny Amigurumi", price: 1200, maker: "Faith N." },
  { name: "Baby Beanie Set", price: 1500, maker: "Mercy K." },
  { name: "Boho Table Mat", price: 900, maker: "Amani W." },
  { name: "Chunky Throw Blanket", price: 5500, maker: "Grace A." },
];

function Shop() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <p className="font-script text-2xl text-accent">Made by hand, with purpose</p>
      <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Shop Handmade Products</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Every piece is crocheted from recycled yarn by our artisans. Tap a product to order on WhatsApp.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <article key={p.name} className="overflow-hidden rounded-3xl border border-border bg-card shadow-cute">
            <div className={`aspect-[4/3] ${i % 2 ? "bg-eco" : "bg-cute"} opacity-80`} />
            <div className="p-5">
              <h2 className="font-display text-xl font-semibold">{p.name}</h2>
              <p className="text-sm text-muted-foreground">by {p.maker}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-semibold text-primary">KES {p.price.toLocaleString()}</span>
                <a href={waLink(`Hi Snow Crochet! I'd like to order the ${p.name} (KES ${p.price}).`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                  <MessageCircle className="size-4" /> Order
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
