import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, Flower2, Heart, ShoppingCart } from "lucide-react";
import rose from "../assets/crochet_rose.jpg.asset.json";
import { useCart } from "../components/cart-context";
import { Button } from "../components/ui/button";
import { CAMPAIGN_SHARE_PER_FLOWER_KES, FLOWER_PRICE_KES, GIRL_TARGET, PILOT_FLOWER_TARGET, campaignContributionForFlowers } from "../lib/campaign";

export const Route = createFileRoute("/girl-power")({
  head: () => ({
    meta: [
      { title: "Flowers for Girl Power Campaign — Snow Crochet" },
      { name: "description", content: "Buy a handmade crochet flower for KSh 500. KSh 150 from every flower supports reusable menstrual kits for girls in Kenya." },
      { property: "og:title", content: "Flowers for Girl Power Campaign — Snow Crochet" },
      { property: "og:description", content: "Buy a handmade crochet flower and support reusable menstrual kits for girls in Kenya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GirlPower,
});

function GirlPower() {
  return (
    <CampaignPage />
  );
}

function CampaignPage() {
  const { addItem } = useCart();
  const [donation, setDonation] = useState("500");
  const addFlowers = (quantity: number) => {
    for (let index = 0; index < quantity; index += 1) {
      addItem({ id: "girl-power-flower", name: "Girl Power crochet flower", unitPrice: FLOWER_PRICE_KES, kind: "flower", image: rose.url });
    }
  };

  return (
    <div className="bg-campaign-pattern text-campaign-ink">
      <nav aria-label="Campaign sections" className="mx-auto flex max-w-6xl flex-wrap items-center gap-5 px-5 py-4 text-sm font-medium">
        <a href="#campaign" className="text-campaign-accent">Campaign</a>
        <a href="#impact" className="text-campaign-muted hover:text-campaign-accent">Our impact</a>
        <a href="#support" className="text-campaign-muted hover:text-campaign-accent">Support</a>
        <a href="#support" className="ml-auto inline-flex items-center gap-2 text-campaign-accent">Buy a flower <ArrowDown className="size-4" /></a>
      </nav>

      <section id="campaign" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-6 md:grid-cols-[1.08fr_0.92fr] md:gap-12 md:pb-20">
        <div>
          <p className="text-xs font-bold uppercase text-campaign-accent">Snow Crochet in collaboration with community-based organizations</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-semibold leading-tight sm:text-6xl">Flowers for <span className="text-campaign-accent">Girl Power</span></h1>
          <p className="mt-4 text-xl font-medium">Buy a flower as a gift. Restore and protect a girl’s dignity.</p>
          <div className="mt-5 space-y-3 text-campaign-muted">
            <p>UNFPA reports that <strong className="text-campaign-ink">1 million Kenyan girls</strong> miss <strong className="text-campaign-ink">3–4 school days</strong> each month because of a lack of sanitary pads, while <strong className="text-campaign-ink">26.9% of communities</strong> report that menstruation cannot be openly discussed.</p>
            <p>Your support helps provide menstrual products and menstrual-health education, while creating skills and economic opportunities for the artisans making each crochet flower.</p>
          </div>

          <div className="mt-6 grid max-w-xl grid-cols-2 rounded-3xl border border-campaign-accent/20 bg-campaign-panel p-4 shadow-cute">
            <div className="border-r border-border pr-4">
              <p className="text-xs font-semibold uppercase text-campaign-muted">Flower price</p>
              <p className="mt-1 font-display text-2xl font-semibold text-campaign-accent">KSh {FLOWER_PRICE_KES}</p>
            </div>
            <div className="pl-4">
              <p className="text-xs font-semibold uppercase text-campaign-muted">Campaign share</p>
              <p className="mt-1 font-display text-2xl font-semibold text-campaign-accent">KSh {CAMPAIGN_SHARE_PER_FLOWER_KES}</p>
            </div>
            <p className="col-span-2 mt-3 text-center text-sm italic text-campaign-accent">30% of every flower funds the campaign</p>
          </div>
          <Button onClick={() => addFlowers(1)} className="mt-5 h-12 rounded-full bg-campaign-accent px-7 font-bold text-primary-foreground hover:bg-campaign-accent/90">
            <ShoppingCart aria-hidden="true" /> Add a flower to cart
          </Button>
          <p className="mt-2 text-sm text-campaign-muted">Choose quantity and delivery at checkout. Pay by M-PESA Till.</p>
        </div>

        <figure className="relative mx-auto w-full max-w-[500px]">
          <img src={rose.url} alt="Handmade pink crochet rose held in a hand" fetchPriority="high" width={700} height={900} className="aspect-[3/4] w-full rounded-3xl object-cover shadow-cute" />
          <figcaption className="absolute bottom-4 right-4 rounded-full bg-campaign-panel px-4 py-2 text-xs font-semibold uppercase text-campaign-accent">Handmade in Kenya</figcaption>
        </figure>
      </section>

      <section id="impact" className="border-y border-campaign-accent/15 bg-campaign-panel/80">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 md:grid-cols-[1fr_1.2fr]">
          <article className="flex items-center gap-4 rounded-2xl border border-campaign-accent/20 p-5">
            <Flower2 className="size-9 shrink-0 text-campaign-accent" />
            <div><p className="text-xs font-bold uppercase text-campaign-muted">Girls targeted for support</p><p className="font-display text-3xl font-semibold">0 / {GIRL_TARGET} girls</p></div>
            <p className="ml-auto max-w-36 text-sm text-campaign-muted">Every four flowers can support one girl.</p>
          </article>
          <article className="grid grid-cols-3 gap-3 rounded-2xl border border-campaign-accent/20 p-5">
            <div><p className="text-xs font-bold uppercase text-campaign-muted">Campaign pilot</p><p className="mt-1 font-display text-xl font-semibold">{PILOT_FLOWER_TARGET} flowers</p></div>
            <div><p className="text-xs font-bold uppercase text-campaign-muted">Raised so far</p><p className="mt-1 font-display text-xl font-semibold">KSh 0</p><p className="text-xs text-campaign-muted">of KSh 30,000</p></div>
            <div><p className="text-xs font-bold uppercase text-campaign-muted">Target</p><p className="mt-1 font-display text-xl font-semibold">KSh 30,000</p><p className="text-xs text-campaign-muted">0 of {PILOT_FLOWER_TARGET} flowers</p></div>
            <p className="col-span-3 text-xs text-campaign-muted">Flowers sold × KSh {CAMPAIGN_SHARE_PER_FLOWER_KES} = campaign contribution. Final fund use and impact reporting will be agreed with partner community-based organizations.</p>
          </article>
        </div>
      </section>

      <section id="support" className="mx-auto max-w-6xl px-5 py-14">
        <p className="text-sm font-bold uppercase text-campaign-accent">More ways to help</p>
        <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Choose how you’d like to help.</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-campaign-accent/20 bg-campaign-panel p-6 shadow-cute">
            <Flower2 className="size-8 text-campaign-accent" />
            <h3 className="mt-3 font-display text-2xl font-semibold">Buy a handmade flower</h3>
            <p className="mt-2 text-campaign-muted">A lasting gift that supports menstrual-health resources and artisan skills.</p>
            <p className="mt-4 font-display text-2xl font-semibold text-campaign-accent">KSh {FLOWER_PRICE_KES}</p>
            <p className="text-sm text-campaign-muted">KSh {campaignContributionForFlowers(1)} goes to the campaign</p>
            <Button onClick={() => addFlowers(1)} className="mt-5 rounded-full bg-campaign-accent px-5 text-primary-foreground hover:bg-campaign-accent/90"><Heart aria-hidden="true" /> Add to cart</Button>
          </article>
          <form className="rounded-3xl border border-campaign-accent/20 bg-campaign-panel p-6 shadow-cute" onSubmit={(event) => {
            event.preventDefault();
            const amount = Number(donation);
            if (Number.isInteger(amount) && amount >= 50) {
              addItem({ id: `campaign-donation-${amount}`, name: "Direct Girl Power donation", unitPrice: amount, kind: "donation" });
            }
          }}>
            <Heart className="size-8 text-campaign-accent" />
            <h3 className="mt-3 font-display text-2xl font-semibold">Donate directly</h3>
            <p className="mt-2 text-campaign-muted">Contribute any amount to help provide reusable menstrual kits and menstrual-health education.</p>
            <label htmlFor="donation-amount" className="mt-4 block text-sm font-semibold">Donation amount (KSh)</label>
            <input id="donation-amount" type="number" min="50" step="50" required value={donation} onChange={(event) => setDonation(event.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring" />
            <Button type="submit" variant="outline" className="mt-4 rounded-full border-campaign-accent text-campaign-accent"><ShoppingCart aria-hidden="true" /> Add donation to cart</Button>
          </form>
        </div>
      </section>
    </div>
  );
}
