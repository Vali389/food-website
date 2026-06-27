import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Users, Sparkles } from "lucide-react";

export default function AboutTeaser() {
  return (
    <section className="relative py-28 bg-[var(--zk-ink)] text-white overflow-hidden" data-testid="about-teaser">
      <div className="absolute inset-0 [background-image:radial-gradient(circle_at_25%_30%,rgba(225,29,72,0.35),transparent_50%),radial-gradient(circle_at_75%_70%,rgba(245,158,11,0.18),transparent_50%)]" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7"
        >
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-[var(--zk-accent)] font-semibold">
            Why ZipKaro
          </span>
          <h2 className="font-heading mt-4 text-5xl md:text-7xl font-black tracking-tight leading-[0.95]">
            Cooked like home.<br />
            <span className="text-[var(--zk-primary)] italic font-serif">Served like royalty.</span>
          </h2>
          <p className="mt-6 text-white/70 text-lg max-w-2xl leading-relaxed">
            Every order is hand-cooked, hand-packed and dispatched in record time. We never microwave, never reheat, and never compromise on ingredients.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/about"
              data-testid="about-link-btn"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--zk-primary)] hover:bg-[var(--zk-primary-hover)] text-white px-6 py-3 text-sm font-semibold"
            >
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              data-testid="contact-link-btn"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white px-6 py-3 text-sm font-semibold"
            >
              Contact us
            </Link>
          </div>
        </motion.div>
        <div className="lg:col-span-5 grid grid-cols-2 gap-4" style={{ perspective: 1000 }}>
          {[
            { Icon: Award, v: "26+", l: "years of dum-cooking" },
            { Icon: Users, v: "12K+", l: "daily happy orders" },
            { Icon: Sparkles, v: "18", l: "master chefs" },
            { Icon: Sparkles, v: "23+", l: "partner kitchens" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, rotateY: -30, y: 30 }}
              whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              style={{ transformStyle: "preserve-3d" }}
              className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur p-6"
            >
              <s.Icon className="h-5 w-5 text-[var(--zk-accent)]" />
              <div className="font-heading text-4xl font-black mt-3">{s.v}</div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/60 mt-1">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
