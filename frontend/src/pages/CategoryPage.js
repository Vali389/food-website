import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ChefHat } from "lucide-react";
import { CATEGORIES, productsByCategory } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function CategoryPage() {
  const { slug } = useParams();
  const category = CATEGORIES.find((c) => c.slug === slug);
  const products = productsByCategory(slug);

  if (!category) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center pt-24">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-black">Category not found</h1>
          <Link to="/" className="text-[var(--zk-primary)] mt-4 inline-block">← back home</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-20 bg-[var(--zk-base)]" data-testid={`category-page-${slug}`}>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 [background-image:radial-gradient(circle_at_20%_20%,rgba(226,83,38,0.12),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(232,170,66,0.12),transparent_45%)]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-14">
          <Link to="/" data-testid="back-home-link" className="inline-flex items-center gap-2 text-sm text-[var(--zk-muted)] hover:text-[var(--zk-primary)]">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-black/5 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-[var(--zk-primary)] font-semibold">
              <ChefHat className="h-3.5 w-3.5" /> {products.length} dishes
            </div>
            <h1 className="font-heading mt-4 text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] text-[var(--zk-ink)]">
              {category.name}.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-[var(--zk-muted)] leading-relaxed">{category.description}</p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <ProductCard product={p} index={i} key={p.slug} />
          ))}
        </div>
      </section>
    </main>
  );
}
