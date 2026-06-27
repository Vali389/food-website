import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChefHat } from "lucide-react";
import { CATEGORIES } from "../data/products";

const colors = ["#E25326", "#2A3B2A", "#E8AA42", "#7B3F2A", "#3F5E3F", "#C2431E"];

export default function CategoryStrip() {
  return (
    <section className="relative py-24 bg-[var(--zk-cream)]" data-testid="category-strip">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-black/5 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-[var(--zk-primary)] font-semibold">
              <ChefHat className="h-3.5 w-3.5" /> Browse by craving
            </div>
            <h2 className="font-heading mt-5 text-4xl md:text-6xl font-black text-[var(--zk-ink)] tracking-tight leading-[0.95]">
              Pick a craving.<br />
              <span className="text-[var(--zk-primary)] italic font-serif">We'll do the magic.</span>
            </h2>
          </div>
          <p className="text-[var(--zk-muted)] max-w-md leading-relaxed">
            Six legendary categories, each prepared by speciality chefs, packaged hot and dispatched to you in under 30 minutes.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
            >
              <Link
                to={`/category/${c.slug}`}
                data-testid={`cat-card-${c.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-3xl text-white"
                style={{ background: colors[i % colors.length] }}
              >
                <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_30%_20%,white,transparent_50%)]" />
                <div className="relative h-full flex flex-col justify-between p-5">
                  <span className="text-[10px] uppercase tracking-[0.3em] opacity-80">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-heading font-black text-2xl leading-tight">{c.name}</h3>
                    <p className="mt-1 text-xs opacity-80 leading-snug line-clamp-2">{c.description}</p>
                    <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      Explore →
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
