import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChefHat } from "lucide-react";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "../data/products";

export default function ProductsShowcase() {
  // Pick a curated mix from different categories
  const featured = [
    "hyderabadi-chicken-biryani",
    "butter-chicken",
    "paneer-butter-masala",
    "kacchi-gosht-biryani",
    "chilli-paneer",
    "kulfi-falooda",
  ]
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter(Boolean);

  return (
    <section id="products" className="relative py-24 bg-[var(--zk-base)]" data-testid="our-products-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--zk-primary-soft)] border border-[var(--zk-primary)]/15 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-[var(--zk-primary)] font-semibold">
              <ChefHat className="h-3.5 w-3.5" /> Our Products
            </div>
            <h2 className="font-heading mt-5 text-5xl md:text-7xl font-black text-[var(--zk-ink)] tracking-tight leading-[0.95]">
              Hand-picked,<br />
              <span className="text-[var(--zk-primary)] italic font-serif">today's bestsellers.</span>
            </h2>
          </div>
          <Link
            to="/products"
            data-testid="see-all-products"
            className="group inline-flex items-center gap-2 self-start md:self-end rounded-full bg-[var(--zk-ink)] hover:bg-black text-white px-6 py-3 text-sm font-semibold"
          >
            See all products
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((p, i) => (
            <ProductCard product={p} key={p.slug} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
