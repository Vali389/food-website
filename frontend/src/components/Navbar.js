import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { ShoppingBag, Flame, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";

const LINKS = [
  { to: "/", label: "Home", testid: "home" },
  { to: "/products", label: "Products", testid: "products" },
  { to: "/services", label: "Services", testid: "services" },
  { to: "/about", label: "About", testid: "about" },
  { to: "/contact", label: "Contact", testid: "contact" },
];

export default function Navbar() {
  const { totals, setDrawerOpen } = useCart();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-40 transition-all ${
        scrolled || location.pathname !== "/"
          ? "bg-white/85 backdrop-blur-xl border-b border-black/5 shadow-sm"
          : "bg-white/60 backdrop-blur-md"
      }`}
      data-testid="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 group" data-testid="logo-link">
          <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--zk-primary)] text-white shadow-lg shadow-[var(--zk-primary)]/30 group-hover:scale-110 group-hover:rotate-6 transition-transform">
            <Flame className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-heading font-black text-xl tracking-tight text-[var(--zk-ink)]">ZipKaro</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--zk-muted)]">Food Co.</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`nav-${l.testid}`}
              end={l.to === "/"}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  isActive
                    ? "bg-[var(--zk-primary)] text-white shadow-md shadow-[var(--zk-primary)]/30"
                    : "text-[var(--zk-ink)]/80 hover:text-[var(--zk-primary)]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDrawerOpen(true)}
            data-testid="open-cart-btn"
            className="relative inline-flex items-center gap-2 h-10 pl-4 pr-5 rounded-full font-semibold text-sm bg-[var(--zk-primary)] text-white shadow-lg shadow-[var(--zk-primary)]/30 hover:bg-[var(--zk-primary-hover)] hover:scale-[1.03] transition-all"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <span
              data-testid="cart-count-badge"
              className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--zk-ink)] text-white text-[11px] font-bold px-1.5"
            >
              {totals.count}
            </span>
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-black/10 bg-white"
            data-testid="mobile-menu-btn"
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-black/5 overflow-hidden"
            data-testid="mobile-menu"
          >
            <div className="px-6 py-4 grid gap-1">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  data-testid={`mob-nav-${l.testid}`}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-2xl text-sm font-semibold ${isActive ? "bg-[var(--zk-primary)] text-white" : "text-[var(--zk-ink)] hover:bg-[var(--zk-cream)]"}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
