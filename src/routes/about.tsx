import { createFileRoute } from "@tanstack/react-router";
import balaclava from "../assets/horned_balaclava.jpg.asset.json";
import hat from "../assets/bucket_hat.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Snow Crochet" },
      { name: "description", content: "Snow Crochet is a Kenyan social enterprise uniting craft, circular fashion and social impact." },
      { property: "og:title", content: "About Us — Snow Crochet" },
      { property: "og:description", content: "A Kenyan social enterprise uniting craft, circular fashion and social impact." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="bg-soft">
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
      <section className="mx-auto grid max-w-4xl gap-6 px-5 pb-20 sm:grid-cols-2">
        <img src={hat.url} alt="Two-tone crochet bucket hat" loading="lazy" width={600} height={600} className="aspect-square w-full rounded-3xl object-cover shadow-cute" />
        <img src={balaclava.url} alt="Black crochet balaclava with horns" loading="lazy" width={600} height={600} className="aspect-square w-full rounded-3xl object-cover shadow-cute" />
      </section>
    </div>
  );
}
