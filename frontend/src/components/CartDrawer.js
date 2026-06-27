import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import SmartImage from "./SmartImage";

export default function CartDrawer() {
  const { items, drawerOpen, setDrawerOpen, updateQty, removeItem, totals } = useCart();

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
            data-testid="cart-overlay"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 240 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col"
            data-testid="cart-drawer"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--zk-primary)]/10 text-[var(--zk-primary)]">
                  <ShoppingBag className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-heading font-black text-xl text-[var(--zk-ink)]">Your Cart</h2>
                  <p className="text-xs text-[var(--zk-muted)]">{totals.count} item(s)</p>
                </div>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-black/5"
                data-testid="close-cart-btn"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-20">
                  <div className="h-20 w-20 rounded-full bg-[var(--zk-cream)] flex items-center justify-center">
                    <ShoppingBag className="h-8 w-8 text-[var(--zk-primary)]" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-[var(--zk-ink)]">Your cart is empty</h3>
                  <p className="text-sm text-[var(--zk-muted)] max-w-xs">
                    Pick a biryani, kebab or mithai and we'll start packing!
                  </p>
                  <button
                    onClick={() => setDrawerOpen(false)}
                    className="mt-3 rounded-full bg-[var(--zk-primary)] text-white px-6 py-3 text-sm font-semibold hover:bg-[var(--zk-primary-hover)]"
                    data-testid="cart-browse-btn"
                  >
                    Browse menu
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((it) => (
                    <li key={it.slug} className="flex gap-4" data-testid={`cart-item-${it.slug}`}>
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[var(--zk-cream)]">
                        <SmartImage src={it.image} fallback={it.fallback} alt={it.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-heading font-semibold text-[var(--zk-ink)] leading-tight">{it.name}</h4>
                          <button
                            onClick={() => removeItem(it.slug)}
                            className="text-[var(--zk-muted)] hover:text-[var(--zk-primary)]"
                            data-testid={`remove-item-${it.slug}`}
                            aria-label="Remove"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-sm text-[var(--zk-muted)] mt-0.5">₹{it.price}</p>
                        <div className="mt-2 inline-flex items-center gap-1 rounded-full border border-black/10 p-1">
                          <button
                            onClick={() => updateQty(it.slug, it.qty - 1)}
                            className="h-7 w-7 inline-flex items-center justify-center rounded-full hover:bg-black/5"
                            data-testid={`decrease-qty-${it.slug}`}
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-6 text-center text-sm font-semibold" data-testid={`qty-${it.slug}`}>{it.qty}</span>
                          <button
                            onClick={() => updateQty(it.slug, it.qty + 1)}
                            className="h-7 w-7 inline-flex items-center justify-center rounded-full hover:bg-black/5"
                            data-testid={`increase-qty-${it.slug}`}
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-black/5 px-6 py-5 space-y-3 bg-[var(--zk-cream)]">
                <Row label="Subtotal" value={`₹${totals.subtotal}`} />
                <Row label="GST (5%)" value={`₹${totals.tax}`} />
                <Row label="Delivery" value={totals.delivery === 0 ? "FREE" : `₹${totals.delivery}`} />
                <div className="h-px bg-black/10" />
                <Row label="Total" value={`₹${totals.grandTotal}`} big />
                <Link
                  to="/checkout"
                  onClick={() => setDrawerOpen(false)}
                  data-testid="proceed-to-checkout-btn"
                  className="block w-full text-center rounded-full bg-[var(--zk-ink)] text-white py-4 font-semibold text-sm hover:bg-black transition-colors"
                >
                  Proceed to Checkout →
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Row({ label, value, big }) {
  return (
    <div className="flex items-center justify-between">
      <span className={`${big ? "font-heading font-black text-lg text-[var(--zk-ink)]" : "text-sm text-[var(--zk-muted)]"}`}>{label}</span>
      <span className={`${big ? "font-heading font-black text-2xl text-[var(--zk-primary)]" : "text-sm font-semibold text-[var(--zk-ink)]"}`}>{value}</span>
    </div>
  );
}
