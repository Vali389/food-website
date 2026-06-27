import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import { PRODUCTS, CATEGORIES } from "../data/products";

export default function FeaturedMenu() {
  return (
    <section id="menu" className="relative py-24 bg-[var(--zk-base)]" data-testid="featured-menu">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-24">
        {CATEGORIES.map((cat) => {
          const items = PRODUCTS.filter((p) => p.category === cat.slug).slice(0, 3);
          if (!items.length) return null;
          return (
            <div key={cat.slug} data-testid={`featured-${cat.slug}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
              >
                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-[var(--zk-primary)] font-semibold mb-2">
                    The {cat.name} Collection
                  </div>
                  <h3 className="font-heading text-4xl md:text-5xl font-black text-[var(--zk-ink)] tracking-tight">
                    {cat.description}
                  </h3>
                </div>
                <Link
                  to={`/category/${cat.slug}`}
                  data-testid={`see-all-${cat.slug}`}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--zk-ink)] hover:text-[var(--zk-primary)]"
                >
                  See all
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((p, i) => (
                  <ProductCard product={p} key={p.slug} index={i} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
