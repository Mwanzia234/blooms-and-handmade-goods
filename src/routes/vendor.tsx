import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { waLink } from "../components/site-chrome";

export const Route = createFileRoute("/vendor")({
  head: () => ({
    meta: [
      { title: "Become a Vendor — Snow Crochet" },
      { name: "description", content: "Sell your handmade products with Snow Crochet." },
      { property: "og:title", content: "Become a Vendor — Snow Crochet" },
      { property: "og:description", content: "Sell your handmade products with Snow Crochet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Vendor,
});

const field = "mt-1 w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:ring-2 focus:ring-ring";

function Vendor() {
  const [f, setF] = useState({ name: "", phone: "", location: "", products: "" });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Hi Snow Crochet! I'd like to become a vendor.\nName: ${f.name}\nPhone: ${f.phone}\nLocation: ${f.location}\nWhat I make: ${f.products}`;
    window.open(waLink(msg), "_blank", "noopener");
  };
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2">
      <div>
        <p className="font-script text-2xl text-accent">Join our artisans</p>
        <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Become a Vendor</h1>
        <p className="mt-4 text-lg text-muted-foreground">Turn your craft into income. We help you reach buyers, source recycled yarn and tell the story behind every stitch.</p>
        <ul className="mt-6 space-y-3 text-foreground">
          <li>• Your products listed in our shop</li>
          <li>• Access to recycled materials</li>
          <li>• Training and a supportive community</li>
        </ul>
      </div>
      <form onSubmit={submit} className="rounded-3xl border border-border bg-card p-7 shadow-cute">
        <label className="block text-sm font-medium">Full name<input required className={field} value={f.name} onChange={set("name")} /></label>
        <label className="mt-4 block text-sm font-medium">Phone number<input required type="tel" className={field} value={f.phone} onChange={set("phone")} /></label>
        <label className="mt-4 block text-sm font-medium">Location<input required className={field} value={f.location} onChange={set("location")} /></label>
        <label className="mt-4 block text-sm font-medium">What do you make?<textarea required rows={4} className={field} value={f.products} onChange={set("products")} /></label>
        <button type="submit" className="mt-6 w-full rounded-full bg-cute px-5 py-3 font-semibold text-primary-foreground shadow-cute hover:opacity-90">Send application on WhatsApp</button>
      </form>
    </div>
  );
}
