import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Clock, Flame, Plus, Minus, ShieldCheck, Truck, Award } from "lucide-react";
import { productBySlug, PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";
import SmartImage from "../components/SmartImage";
import ProductCard from "../components/ProductCard";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = productBySlug(slug);
  const { addItem, setDrawerOpen } = useCart();
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");

  if (!product) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center pt-24">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-black">Dish not found</h1>
          <Link to="/" className="text-[var(--zk-primary)] mt-4 inline-block">← back home</Link>
        </div>
      </main>
    );
  }

  const related = PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

  const handleAdd = (goToCheckout = false) => {
    addItem({ ...product, notes }, qty);
    if (goToCheckout) {
      setDrawerOpen(false);
      navigate("/checkout");
    }
  };

  return (
    <main className="pt-28 pb-20 bg-[var(--zk-base)]" data-testid={`product-page-${slug}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Link to={`/category/${product.category}`} className="inline-flex items-center gap-2 text-sm text-[var(--zk-muted)] hover:text-[var(--zk-primary)]" data-testid="back-to-category">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>

        <div className="mt-6 grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-[var(--zk-cream)] shadow-2xl">
              <SmartImage src={`/menu/${product.slug}.png`} fallback={product.fallback} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute top-5 left-5 flex gap-2">
                <span className={`inline-flex items-center justify-center h-8 w-8 rounded-md border-2 bg-white ${product.veg ? "border-green-600" : "border-red-600"}`}>
                  <span className={`block h-3 w-3 rounded-full ${product.veg ? "bg-green-600" : "bg-red-600"}`} />
                </span>
                {product.spicy > 1 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--zk-primary)] shadow">
                    <Flame className="h-3.5 w-3.5" /> Spicy
                  </span>
                )}
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { Icon: Truck, t: "Free delivery", s: "Above ₹499" },
                { Icon: ShieldCheck, t: "100% Hygiene", s: "ISO-certified kitchen" },
                { Icon: Award, t: "Chef-crafted", s: "By 18 master chefs" },
              ].map(({ Icon, t, s }) => (
                <div key={t} className="rounded-2xl bg-white border border-black/5 p-3 text-center">
                  <Icon className="h-4 w-4 mx-auto text-[var(--zk-primary)]" />
                  <div className="mt-1.5 text-[11px] font-bold text-[var(--zk-ink)]">{t}</div>
                  <div className="text-[10px] text-[var(--zk-muted)]">{s}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="flex flex-col">
            <div className="text-xs uppercase tracking-[0.3em] text-[var(--zk-primary)] font-semibold">
              {product.category}
            </div>
            <h1 className="font-heading mt-3 text-4xl md:text-6xl font-black tracking-tight leading-[0.95] text-[var(--zk-ink)]">{product.name}</h1>
            <p className="mt-2 text-lg text-[var(--zk-muted)]">{product.tagline}</p>

            <div className="mt-5 flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5 text-[var(--zk-ink)] font-semibold">
                <Star className="h-4 w-4 fill-[var(--zk-accent)] text-[var(--zk-accent)]" /> {product.rating} (2.1k)
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--zk-muted)]">
                <Clock className="h-4 w-4" /> {product.time}
              </span>
            </div>

            <p className="mt-6 text-[var(--zk-ink)]/80 leading-relaxed text-base">{product.description}</p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {product.highlights.map((h) => (
                <div key={h} className="rounded-2xl bg-white border border-black/5 px-3 py-3 text-center text-xs font-semibold text-[var(--zk-ink)]">
                  {h}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <label className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--zk-muted)]" htmlFor="notes">
                Special instructions (for chef)
              </label>
              <textarea
                id="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. less spicy, extra raita, no onion..."
                data-testid="product-notes-input"
                className="mt-2 w-full rounded-2xl border border-black/10 bg-white p-4 text-sm focus:outline-none focus:border-[var(--zk-primary)] focus:ring-4 focus:ring-[var(--zk-primary)]/10 transition-all"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-end gap-5">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-[var(--zk-muted)]">Price</div>
                <div className="font-heading text-5xl font-black text-[var(--zk-ink)]">
                  ₹{product.price * qty}
                </div>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 p-1.5 bg-white">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="h-10 w-10 inline-flex items-center justify-center rounded-full hover:bg-black/5"
                  data-testid="decrease-product-qty"
                  aria-label="Decrease"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-8 text-center font-bold text-lg" data-testid="product-qty">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="h-10 w-10 inline-flex items-center justify-center rounded-full hover:bg-black/5"
                  data-testid="increase-product-qty"
                  aria-label="Increase"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => handleAdd(false)}
                data-testid="add-to-cart-detail-btn"
                className="flex-1 rounded-full bg-white border-2 border-[var(--zk-ink)] text-[var(--zk-ink)] py-4 font-semibold text-sm hover:bg-[var(--zk-ink)] hover:text-white transition-all"
              >
                Add to Cart
              </button>
              <button
                onClick={() => handleAdd(true)}
                data-testid="buy-now-btn"
                className="flex-1 rounded-full bg-[var(--zk-primary)] hover:bg-[var(--zk-primary-hover)] text-white py-4 font-semibold text-sm shadow-lg shadow-[var(--zk-primary)]/30 transition-all"
              >
                Buy Now →
              </button>
            </div>
          </motion.div>
        </div>

        {related.length > 0 && (
          <section className="mt-24">
            <h3 className="font-heading text-3xl md:text-4xl font-black text-[var(--zk-ink)] mb-8">
              You might also love
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((p, i) => <ProductCard product={p} key={p.slug} index={i} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
