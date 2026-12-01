import { Link } from "@tanstack/react-router";
import logo from "../assets/snow_crochet_logo.jpg.asset.json";

export const WHATSAPP = "254724478908";
export const waLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/girl-power", label: "Girl Power" },
  { to: "/vendor", label: "Become a Vendor" },
  { to: "/about", label: "About Us" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
        <Link to="/" className="flex items-center gap-3 font-script text-3xl font-bold text-primary">
          <img src={logo.url} alt="Snow Crochet logo" width={56} height={56} fetchPriority="high" className="size-14 rounded-full shadow-cute" />
          Snow Crochet
        </Link>
        <nav className="flex flex-wrap gap-1 text-sm font-medium sm:gap-3">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="rounded-full px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground" activeOptions={{ exact: true }} activeProps={{ className: "bg-secondary text-secondary-foreground" }}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p><span className="font-script text-xl text-primary">Snow Crochet</span> · Turning waste into warmth</p>
        <a href={waLink("Hi Snow Crochet!")} target="_blank" rel="noreferrer" className="hover:text-primary">Chat with us on WhatsApp</a>
      </div>
    </footer>
  );
}
