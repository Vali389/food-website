import { Flame, Instagram, Twitter, Facebook } from "lucide-react";
import { Link } from "react-router-dom";

const PAGES = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative mt-32 bg-[var(--zk-ink)] text-white overflow-hidden" data-testid="footer">
      <div className="absolute inset-0 [background-image:radial-gradient(circle_at_20%_20%,rgba(225,29,72,0.30),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(245,158,11,0.18),transparent_45%)]" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--zk-primary)]">
              <Flame className="h-6 w-6" />
            </span>
            <span className="font-heading text-3xl font-black">ZipKaro Food Co.</span>
          </div>
          <p className="mt-5 text-white/70 max-w-md leading-relaxed">
            Royal recipes, real ingredients, ridiculously quick delivery. From our copper handis to your table — piping hot, every single time.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-[var(--zk-primary)] transition-colors" aria-label="social">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading font-bold uppercase text-sm tracking-[0.2em] text-[var(--zk-accent)]">Pages</h4>
          <ul className="mt-4 space-y-2.5">
            {PAGES.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="text-white/70 hover:text-white text-sm">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-bold uppercase text-sm tracking-[0.2em] text-[var(--zk-accent)]">Reach Us</h4>
          <ul className="mt-4 space-y-2.5 text-white/70 text-sm">
            <li>Mon–Sun, 11AM – 11PM</li>
            <li>+91 90000 12345</li>
            <li>hello@zipkaro.store</li>
            <li>Bangalore • Mumbai • Delhi</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-6 text-center text-white/40 text-xs">
        © {new Date().getFullYear()} ZipKaro Food Co. — Crafted with copper, smoke & spice.
      </div>
    </footer>
  );
}
