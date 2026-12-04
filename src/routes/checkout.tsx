import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Check, Heart, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { useCart } from "../components/cart-context";
import { waLink } from "../components/site-chrome";
import { CAMPAIGN_SHARE_PER_FLOWER_KES } from "../lib/campaign";

const TILL_NUMBER = "1746829";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Your Cart & Checkout — Snow Crochet" },
      { name: "description", content: "Review your Snow Crochet order, choose delivery, and pay by M-PESA Till." },
      { property: "og:title", content: "Your Cart & Checkout — Snow Crochet" },
      { property: "og:description", content: "Review your Snow Crochet order and arrange delivery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { items, subtotal, setQuantity, removeItem } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [delivery, setDelivery] = useState("delivery");
  const [location, setLocation] = useState("");
  const [mpesaReference, setMpesaReference] = useState("");
  const [copied, setCopied] = useState(false);
  const campaignShare = items.reduce((sum, item) => {
    if (item.kind === "flower") return sum + CAMPAIGN_SHARE_PER_FLOWER_KES * item.quantity;
    if (item.kind === "donation") return sum + item.unitPrice * item.quantity;
    return sum;
  }, 0);

  async function copyTill() {
    try {
      await navigator.clipboard.writeText(TILL_NUMBER);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = items.map((item) => `${item.quantity} × ${item.name} — KSh ${(item.unitPrice * item.quantity).toLocaleString()}`);
    const message = [
      "Hi Snow Crochet! I'd like to place this order:",
      ...lines,
      `Items total: KSh ${subtotal.toLocaleString()}`,
      `Campaign contribution: KSh ${campaignShare.toLocaleString()}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Delivery: ${delivery === "delivery" ? `Deliver to ${location}` : "Collection"}`,
      mpesaReference ? `M-PESA reference: ${mpesaReference}` : "M-PESA reference: not yet paid",
      `Pay by M-PESA Buy Goods & Services to Till No. ${TILL_NUMBER}. Please confirm any delivery fee with me.`,
    ].join("\n");
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="font-script text-2xl text-accent">Your order</p>
      <h1 className="mt-2 font-display text-4xl font-semibold">Cart &amp; Checkout</h1>
      {items.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-border bg-card p-8 text-center shadow-cute">
          <ShoppingBag className="mx-auto size-10 text-primary" />
          <h2 className="mt-4 font-display text-2xl font-semibold">Your cart is empty</h2>
          <p className="mt-2 text-muted-foreground">Add a handmade product or a Girl Power flower to get started.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild><Link to="/shop">Shop products</Link></Button>
            <Button asChild variant="outline"><Link to="/girl-power">Explore Girl Power flowers</Link></Button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <section aria-label="Items in your cart" className="space-y-4">
            {items.map((item) => (
              <article key={item.id} className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-card p-4 shadow-cute sm:grid-cols-[112px_minmax(0,1fr)_auto]">
                {item.image ? <img src={item.image} alt={item.name} width={112} height={112} className="size-[88px] rounded-xl object-cover sm:size-28" /> : <div className="grid size-[88px] place-items-center rounded-xl bg-secondary sm:size-28"><Heart className="size-7 text-primary" /></div>}
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-semibold">{item.name}</h2>
                  <p className="text-sm text-muted-foreground">KSh {item.unitPrice.toLocaleString()} each</p>
                  <div className="mt-3 flex items-center gap-2">
                    <Button type="button" size="icon" variant="outline" aria-label={`Decrease ${item.name} quantity`} onClick={() => setQuantity(item.id, item.quantity - 1)}><Minus /></Button>
                    <span aria-label={`${item.quantity} items`} className="min-w-8 text-center font-semibold">{item.quantity}</span>
                    <Button type="button" size="icon" variant="outline" aria-label={`Increase ${item.name} quantity`} onClick={() => setQuantity(item.id, item.quantity + 1)}><Plus /></Button>
                    <Button type="button" size="icon" variant="ghost" aria-label={`Remove ${item.name}`} onClick={() => removeItem(item.id)}><Trash2 /></Button>
                  </div>
                </div>
                <p className="col-span-2 self-start text-right font-semibold text-primary sm:col-span-1">KSh {(item.unitPrice * item.quantity).toLocaleString()}</p>
              </article>
            ))}
            <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Continue shopping</Link>
          </section>

          <div className="space-y-5">
            <section className="rounded-2xl border border-border bg-card p-6 shadow-cute">
              <h2 className="font-display text-2xl font-semibold">Order summary</h2>
              <div className="mt-4 flex justify-between border-b border-border pb-4"><span className="text-muted-foreground">Items total</span><strong>KSh {subtotal.toLocaleString()}</strong></div>
              <div className="mt-4 flex justify-between"><span className="text-muted-foreground">Girl Power contribution</span><strong className="text-primary">KSh {campaignShare.toLocaleString()}</strong></div>
              <p className="mt-2 text-xs text-muted-foreground">Delivery fee is confirmed on WhatsApp before dispatch.</p>
              <div className="mt-4 flex justify-between border-t border-border pt-4 text-lg"><strong>Total before delivery</strong><strong>KSh {subtotal.toLocaleString()}</strong></div>
            </section>

            <section className="rounded-2xl border border-primary/25 bg-secondary/60 p-6">
              <h2 className="font-display text-xl font-semibold">Pay by M-PESA</h2>
              <p className="mt-2 text-sm text-muted-foreground">Use Buy Goods &amp; Services and enter this Till number:</p>
              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
                <span className="font-display text-2xl font-semibold text-primary">{TILL_NUMBER}</span>
                <Button type="button" variant="outline" onClick={copyTill} aria-label="Copy Till number">
                  {copied ? <Check /> : <span>Copy</span>}
                </Button>
              </div>
            </section>

            <form onSubmit={submitOrder} className="rounded-2xl border border-border bg-card p-6 shadow-cute">
              <h2 className="font-display text-xl font-semibold">Delivery &amp; contact</h2>
              <label htmlFor="order-name" className="mt-4 block text-sm font-medium">Your name<input id="order-name" required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3" /></label>
              <label htmlFor="order-phone" className="mt-4 block text-sm font-medium">Phone number<input id="order-phone" required type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3" /></label>
              <label htmlFor="order-delivery" className="mt-4 block text-sm font-medium">Delivery option<select id="order-delivery" value={delivery} onChange={(event) => setDelivery(event.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3"><option value="delivery">Delivery — fee confirmed by WhatsApp</option><option value="collection">Collection</option></select></label>
              {delivery === "delivery" && <label htmlFor="order-location" className="mt-4 block text-sm font-medium">Delivery location<input id="order-location" required autoComplete="street-address" value={location} onChange={(event) => setLocation(event.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3" /></label>}
              <label htmlFor="mpesa-reference" className="mt-4 block text-sm font-medium">M-PESA confirmation code (optional)<input id="mpesa-reference" value={mpesaReference} onChange={(event) => setMpesaReference(event.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3" /></label>
              <Button type="submit" className="mt-6 h-12 w-full rounded-full font-semibold">Send order details on WhatsApp</Button>
              <p className="mt-3 text-xs text-muted-foreground">Your order details open in WhatsApp. Payment is confirmed with Snow Crochet before fulfilment.</p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}