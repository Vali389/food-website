import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { Plus, Star, Clock, Flame } from "lucide-react";
import SmartImage from "./SmartImage";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();

  // 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rX = useSpring(useTransform(y, [-50, 50], [8, -8]), { stiffness: 200, damping: 20 });
  const rY = useSpring(useTransform(x, [-50, 50], [-8, 8]), { stiffness: 200, damping: 20 });

  const handleMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: (index % 6) * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ rotateX: rX, rotateY: rY, transformStyle: "preserve-3d", transformPerspective: 1000 }}
      className="group relative"
      data-testid={`product-card-${product.slug}`}
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div className="relative overflow-hidden rounded-3xl bg-white border border-black/5 shadow-[0_8px_30px_-12px_rgba(42,59,42,0.18)] hover:shadow-[0_20px_50px_-12px_rgba(226,83,38,0.35)] transition-all duration-500">
          <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[var(--zk-cream)] to-[var(--zk-cream-2)]">
            <SmartImage
              src={`/menu/${product.slug}.png`}
              fallback={product.fallback}
              alt={product.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute top-3 left-3 flex gap-2">
              <span
                className={`inline-flex items-center justify-center h-6 w-6 rounded-md border-2 bg-white ${
                  product.veg ? "border-green-600" : "border-red-600"
                }`}
                title={product.veg ? "Veg" : "Non-veg"}
              >
                <span className={`block h-2.5 w-2.5 rounded-full ${product.veg ? "bg-green-600" : "bg-red-600"}`} />
              </span>
              {product.spicy > 1 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--zk-primary)] shadow">
                  <Flame className="h-3 w-3" /> Spicy
                </span>
              )}
            </div>
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center gap-1 rounded-full bg-black/70 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-white">
                <Star className="h-3 w-3 fill-[var(--zk-accent)] text-[var(--zk-accent)]" />
                {product.rating}
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-xl text-[var(--zk-ink)] leading-tight truncate">{product.name}</h3>
                <p className="mt-1 text-sm text-[var(--zk-muted)] line-clamp-1">{product.tagline}</p>
              </div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addItem(product, 1);
                }}
                data-testid={`add-to-cart-${product.slug}`}
                className="shrink-0 inline-flex items-center justify-center h-11 w-11 rounded-full bg-[var(--zk-primary)] text-white shadow-lg shadow-[var(--zk-primary)]/30 hover:bg-[var(--zk-primary-hover)] hover:scale-110 transition-all"
                aria-label="Add to cart"
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-baseline gap-1">
                <span className="text-[10px] uppercase tracking-widest text-[var(--zk-muted)]">From</span>
                <span className="font-heading font-black text-2xl text-[var(--zk-ink)]">₹{product.price}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs text-[var(--zk-muted)]">
                <Clock className="h-3.5 w-3.5" /> {product.time}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
