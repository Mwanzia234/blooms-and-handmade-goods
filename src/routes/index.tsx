import { createFileRoute, Link } from "@tanstack/react-router";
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
  { to: "/shop", icon: ShoppingBag, title: "Shop Handmade Products", text: "Scarves, bags, toys and décor crocheted by hand from recycled textiles.", bg: "bg-cute" },
  { to: "/girl-power", icon: Flower2, title: "Flowers for Girl Power Campaign", text: "Buy a forever crochet bouquet — every stem supports girls in our community.", bg: "bg-eco" },
  { to: "/vendor", icon: Store, title: "Become a Vendor", text: "Sell your handmade work with us and grow your income as an artisan.", bg: "bg-cute" },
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
          <Link key={o.to} to={o.to} className="group flex flex-col rounded-3xl border border-border bg-card p-7 shadow-cute transition-transform hover:-translate-y-1">
            <span className={`grid size-14 place-items-center rounded-2xl ${o.bg} text-primary-foreground`}>
              <o.icon className="size-7" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-semibold">{o.title}</h2>
            <p className="mt-3 flex-1 text-muted-foreground">{o.text}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
              Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </section>
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <p className="font-script text-2xl text-accent">About us</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Crafting change, one stitch at a time</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>Snow Crochet is a Kenyan social enterprise at the intersection of creative craftsmanship, circular fashion and social impact.</p>
            <p>Through handmade crochet products, we are exploring ways to give discarded textiles a new life by recovering and repurposing usable materials into valuable products. Our work promotes creative reuse, sustainable fashion and the reduction of textile waste by offering <strong className="text-primary">15% off</strong> on products using recycled material.</p>
            <p>Our social impact initiative, Flowers for Girl Power, combines creativity with menstrual health advocacy. Through the sale of handmade crochet flowers, <strong className="text-primary">30% of the proceeds</strong> goes towards purchasing reusable menstrual kits for girls in need, helping improve access to sustainable menstrual products.</p>
            <p className="font-medium text-foreground">We believe creativity can be a powerful tool for environmental responsibility, economic opportunity and social change.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
