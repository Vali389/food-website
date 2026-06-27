import { motion } from "framer-motion";
import { useState } from "react";
import ProductCard from "../components/ProductCard";
import PageHero from "../components/PageHero";
import { PRODUCTS, CATEGORIES } from "../data/products";

export default function ProductsPage() {
  const [filter, setFilter] = useState("all");
  const list = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <main className="pt-20 pb-20 bg-[var(--zk-base)] min-h-screen" data-testid="products-page">
      <PageHero
        eyebrow="Our Products"
        title="The full"
        italic="menu."
        subtitle={`All ${PRODUCTS.length} dishes, in one delicious scroll.`}
        bgImage="https://images.pexels.com/photos/9738983/pexels-photo-9738983.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 mt-10">
        <div className="flex flex-wrap gap-2 mb-10" data-testid="category-filters">
          {[{ slug: "all", name: "All" }, ...CATEGORIES].map((c) => (
            <button
              key={c.slug}
              onClick={() => setFilter(c.slug)}
              data-testid={`filter-${c.slug}`}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                filter === c.slug
                  ? "bg-[var(--zk-ink)] text-white shadow-lg"
                  : "bg-white border border-black/10 text-[var(--zk-ink)] hover:border-[var(--zk-primary)] hover:text-[var(--zk-primary)]"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((p, i) => (
            <ProductCard product={p} index={i} key={p.slug} />
          ))}
        </div>
      </section>
    </main>
  );
}
