import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import beanie from "../assets/cloud_beanie.jpg.asset.json";
import bag from "../assets/peach_bag.jpg.asset.json";
import hat from "../assets/bucket_hat.jpg.asset.json";
import balaclava from "../assets/horned_balaclava.jpg.asset.json";
import { useCart } from "../components/cart-context";
import { Button } from "../components/ui/button";
import { recycledMaterialPrice } from "../lib/campaign";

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
  { name: "Cloud Beanie", price: 1500, img: beanie.url },
  { name: "Peach Moon Bag", price: 2200, img: bag.url },
  { name: "Two-Tone Bucket Hat", price: 1800, img: hat.url },
  { name: "Horned Balaclava", price: 2000, img: balaclava.url },
];

function Shop() {
  const { addItem } = useCart();
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <p className="font-script text-2xl text-accent">Made by hand, with purpose</p>
      <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Shop Handmade Products</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Every piece is crocheted by our artisans. Enjoy 15% off products made with recycled materials.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <article key={p.name} className="overflow-hidden rounded-3xl border border-border bg-card shadow-cute">
            <img src={p.img} alt={p.name} loading="lazy" width={600} height={600} className="aspect-square w-full object-cover" />
            <div className="p-5">
              <h2 className="font-display text-xl font-semibold">{p.name}</h2>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <span className="text-lg font-semibold text-primary">KSh {recycledMaterialPrice(p.price).toLocaleString()}</span>
                  <span className="ml-2 text-sm text-muted-foreground line-through">KSh {p.price.toLocaleString()}</span>
                </div>
                <Button aria-label={`Add ${p.name} to cart`} size="icon" onClick={() => addItem({ id: p.name, name: p.name, unitPrice: recycledMaterialPrice(p.price), kind: "product", image: p.img })}>
                  <Plus aria-hidden="true" />
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
