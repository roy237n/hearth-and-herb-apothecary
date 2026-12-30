import { Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Clock, MapPin, Moon, Phone, Search, ShoppingCart, Sun, User, ChevronDown, MessageCircle } from "lucide-react";
import { storefrontQuery, overview } from "@/lib/storefront";
import { useCart } from "@/lib/store";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const { data } = useQuery(storefrontQuery);
  const s = data?.settings;
  const products = data?.products ?? [];
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const cart = useCart();
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  };
  const name = s?.pharmacy_name ?? "GL Biochem Peptide";
  const cats = Array.from(new Set(products.map((p) => p.category)));

  return (
    <>
      <div className="border-b bg-background">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-3 px-4 py-3 md:grid-cols-3">
          <div className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />China & UK</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{s?.public_contact_verified ? s.hours : "Worldwide enquiries"}</span>
          </div>
          <Link to="/" className="flex flex-col items-center leading-none">
            <span className="font-display text-2xl font-bold tracking-tight text-foreground">{name}</span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">Peptide Products</span>
          </Link>
          <div className="hidden items-center justify-end gap-4 text-sm md:flex">
            {s?.public_contact_verified && s.phone && <a href={`https://wa.me/${s.phone.replace(/\D/g,"")}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-semibold"><Phone className="h-4 w-4" />WhatsApp {s.phone}</a>}
            <Link to="/admin" aria-label="Staff login" className="flex items-center gap-1.5 rounded-sm px-2 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"><User className="h-4 w-4" /><span className="hidden lg:inline">Staff login</span></Link>
          </div>
        </div>
      </div>
      <div className="sticky top-0 z-30 bg-primary text-primary-foreground shadow">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-2">
          <div className="relative hidden md:block">
            <Button variant="ghost" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Browse all categories" className="flex items-center gap-1 py-2 font-display text-sm font-semibold">
              All Categories <ChevronDown className="h-4 w-4" />
            </Button>
            {open && (
              <div className="absolute left-0 top-full z-40 mt-2 w-56 rounded-md border bg-card py-2 text-card-foreground shadow-lg">
                {cats.map((c) => (
                  <Link key={c} to="/shop" search={{cat:c}} onClick={()=>setOpen(false)} className="block px-4 py-2 text-sm hover:bg-muted">{c}</Link>
                ))}
              </div>
            )}
          </div>
          <nav className="flex flex-wrap gap-x-4 gap-y-2 font-display text-sm font-medium md:border-l md:border-primary-foreground/20 md:pl-6">
            <Link to="/" className="opacity-90 hover:opacity-100">Home</Link>
            <Link to="/shop" className="opacity-90 hover:opacity-100">Shop</Link>
            <Link to="/services-contact" className="opacity-90 hover:opacity-100">Services & Contact</Link>
          </nav>
          <form
            onSubmit={(e) => { e.preventDefault(); nav({ to: "/shop", search: { q } }); }}
            className="order-last flex w-full min-w-0 items-center sm:order-none sm:ml-auto sm:w-auto sm:flex-1 rounded-sm bg-background md:max-w-xs"
          >
            <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" placeholder="Search for products" className="w-full bg-transparent px-3 py-2 text-sm text-foreground outline-none" />
            <Button type="submit" variant="ghost" size="icon" aria-label="Search products" className="text-muted-foreground"><Search className="h-4 w-4" /></Button>
          </form>
          <Link to="/checkout" aria-label="View cart and place an order" className="relative ml-auto p-2 sm:ml-0">
            <ShoppingCart className="h-5 w-5" />
            {cart.count > 0 && <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">{cart.count}</span>}
          </Link>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </>
  );
}

export function SiteFooter() {
  const { data } = useQuery(storefrontQuery);
  const s = data?.settings;

  return (
    <>
      <footer id="contact" className="bg-deep text-deep-foreground">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-xl font-bold">{s?.pharmacy_name}</p>
            <p className="mt-2 max-w-sm text-sm opacity-80">
              {s?.business_description || overview}
            </p>
          </div>
          <div className="text-sm opacity-90">
            <p className="font-display font-semibold">Our business</p>
            <p className="mt-2">China & UK · Worldwide enquiries</p>
            {s?.public_contact_verified && s.address && <p>{s.address}</p>}
            {s?.public_contact_verified && s.hours && <p>{s.hours}</p>}
          </div>
          <div className="text-sm opacity-90">
            <p className="font-display font-semibold">Contact</p>
            {s?.public_contact_verified && <><a className="mt-2 block" href={`https://wa.me/${(s.phone ?? "").replace(/\D/g,"")}`} target="_blank" rel="noopener noreferrer">WhatsApp: {s.phone}</a><a className="block break-all" href={`mailto:${s.email}`}>{s.email}</a></>}
            <Link to="/services-contact" className="mt-3 flex w-fit items-center gap-2 font-medium underline underline-offset-4"><MessageCircle className="h-4 w-4" />Contact & support</Link>
            <Link to="/admin" className="mt-4 flex w-fit items-center gap-1.5 text-xs underline underline-offset-4 opacity-70 transition-opacity hover:opacity-100"><User className="h-3.5 w-3.5" />Staff login</Link>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-6 gap-y-2 border-t border-deep-foreground/10 px-4 pt-6 text-xs opacity-80">
          <Link to="/terms" className="underline">Terms & Conditions</Link>
          <Link to="/privacy" className="underline">Privacy Policy</Link>
          <Link to="/shipping-returns" className="underline">Shipping & Returns</Link>
          <Link to="/disclaimer" className="underline">Product Disclaimer</Link>
        </div>
        <p className="py-4 text-center text-xs opacity-60">© {new Date().getFullYear()} {s?.pharmacy_name}. All rights reserved.</p>
      </footer>
    </>
  );
}
