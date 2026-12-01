import { createFileRoute, Link } from "@tanstack/react-router";
import beanie from "../assets/cloud_beanie.jpg.asset.json";
import rose from "../assets/crochet_rose.jpg.asset.json";
import bag from "../assets/peach_bag.jpg.asset.json";
import { ShoppingBag, Flower2, Store, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Snow Crochet — Handmade with purpose" },
      { name: "description", content: "Shop handmade crochet, buy flowers for the Girl Power Campaign, or become a vendor." },
      { property: "og:title", content: "Snow Crochet — Handmade with purpose" },
      { property: "og:description", content: "Shop handmade crochet, buy flowers for the Girl Power Campaign, or become a vendor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const options = [
  { to: "/shop", icon: ShoppingBag, title: "Shop Handmade Products", text: "Scarves, bags, toys and décor crocheted by hand from recycled textiles.", bg: "bg-cute", img: beanie.url, alt: "Black crochet beanie with red cloud" },
  { to: "/girl-power", icon: Flower2, title: "Flowers for Girl Power Campaign", text: "Buy a forever crochet bouquet — every stem supports girls in our community.", bg: "bg-eco", img: rose.url, alt: "Handmade red crochet rose" },
  { to: "/vendor", icon: Store, title: "Become a Vendor", text: "Sell your handmade work with us and grow your income as an artisan.", bg: "bg-cute", img: bag.url, alt: "Peach crochet handbag" },
] as const;

function Index() {
  return (
    <div className="bg-soft">
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-16 text-center sm:pt-24">
        <p className="font-script text-2xl text-accent">Circular by design</p>
        <h1 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-6xl">
          Turning Waste into Warmth, <span className="text-primary">Creativity into Opportunity</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          Beautiful handmade crochet that empowers artisans and strengthens communities. Where would you like to start?
        </p>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-24 md:grid-cols-3">
        {options.map((o) => (
          <Link key={o.to} to={o.to} className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-cute transition-transform hover:-translate-y-1">
            <img src={o.img} alt={o.alt} width={600} height={450} fetchPriority="high" className="aspect-[4/3] w-full object-cover object-[50%_20%]" />
            <div className="flex flex-1 flex-col p-7">
            <span className={`grid size-14 place-items-center rounded-2xl ${o.bg} text-primary-foreground`}>
              <o.icon className="size-7" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-semibold">{o.title}</h2>
            <p className="mt-3 flex-1 text-muted-foreground">{o.text}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
              Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
