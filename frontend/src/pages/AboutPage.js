import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import { Award, Users, Flame, Heart } from "lucide-react";

const TIMELINE = [
  { y: "1998", t: "One copper handi", d: "Founder Anwar Khan starts a 4-table biryani shack in Old Hyderabad." },
  { y: "2007", t: "First franchise", d: "Crossed 10 outlets across 4 cities — still dum-cooking on coal." },
  { y: "2016", t: "Cloud kitchens", d: "Launched our first delivery-only cloud kitchen network." },
  { y: "2021", t: "ZipKaro app", d: "Built our own delivery tech — 28-minute average delivery, no aggregator markup." },
  { y: "2025", t: "12K daily orders", d: "Master chefs cook for 12,000+ households every single day." },
];

export default function AboutPage() {
  return (
    <main className="pt-20 pb-20 bg-[var(--zk-base)]" data-testid="about-page">
      <PageHero
        eyebrow="About us"
        title="We obsess over"
        italic="every grain."
        subtitle="ZipKaro began as a 4-table biryani shack in Old Hyderabad. 26 years and 12,000 daily orders later, we still cook every biryani in copper handis, on coal, for six hours."
        bgImage="https://images.pexels.com/photos/4669244/pexels-photo-4669244.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { Icon: Award, v: "26+", l: "Years of dum" },
          { Icon: Users, v: "12K", l: "Daily orders" },
          { Icon: Flame, v: "18", l: "Master chefs" },
          { Icon: Heart, v: "4.9★", l: "Avg rating" },
        ].map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-3xl bg-white border border-black/5 p-6 shadow-sm"
          >
            <s.Icon className="h-5 w-5 text-[var(--zk-primary)]" />
            <div className="font-heading font-black text-4xl text-[var(--zk-ink)] mt-3">{s.v}</div>
            <div className="text-xs uppercase tracking-[0.2em] text-[var(--zk-muted)] mt-1">{s.l}</div>
          </motion.div>
        ))}
      </section>

      <section className="max-w-5xl mx-auto px-6 lg:px-10 mt-24">
        <h2 className="font-heading text-4xl md:text-5xl font-black text-[var(--zk-ink)] tracking-tight mb-12">Our journey.</h2>
        <div className="relative pl-10 md:pl-16 space-y-12">
          <div className="absolute left-3 md:left-6 top-0 bottom-0 w-px bg-[var(--zk-primary)]/30" />
          {TIMELINE.map((step, i) => (
            <motion.div
              key={step.y}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
              data-testid={`timeline-${step.y}`}
            >
              <span className="absolute -left-[37px] md:-left-[55px] top-1 h-6 w-6 rounded-full bg-[var(--zk-primary)] ring-4 ring-white" />
              <div className="font-serif italic text-[var(--zk-primary)] text-xl font-bold">{step.y}</div>
              <h3 className="font-heading mt-1 text-2xl font-black text-[var(--zk-ink)]">{step.t}</h3>
              <p className="mt-2 text-[var(--zk-muted)] leading-relaxed">{step.d}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
