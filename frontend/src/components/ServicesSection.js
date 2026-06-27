import { motion } from "framer-motion";
import { Smartphone, Globe, Zap, Truck, ShieldCheck, Clock } from "lucide-react";

const SERVICES = [
  {
    Icon: Smartphone,
    title: "Mobile App",
    desc: "Order from our Android app — track in real-time, save favorites and never queue again.",
    accent: "from-rose-500 to-pink-600",
  },
  {
    Icon: Globe,
    title: "Web App",
    desc: "Browse our entire menu in your browser. Works beautifully on every device, no install.",
    accent: "from-orange-500 to-rose-500",
  },
  {
    Icon: Zap,
    title: "Lightning Delivery",
    desc: "Average 28-minute delivery from 23+ partner kitchens across the city, piping hot.",
    accent: "from-amber-500 to-orange-500",
  },
];

const FEATURES = [
  { Icon: ShieldCheck, t: "ISO-certified kitchens", s: "Triple hygiene checks daily" },
  { Icon: Clock, t: "On-time guarantee", s: "Free if we're late by 10 min" },
  { Icon: Truck, t: "Free delivery", s: "On every order above ₹499" },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 bg-[var(--zk-cream)]" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[var(--zk-primary)]/15 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-[var(--zk-primary)] font-semibold">
            Services
          </div>
          <h2 className="font-heading mt-5 text-5xl md:text-6xl font-black text-[var(--zk-ink)] tracking-tight leading-[0.95]">
            One brand.<br />
            <span className="text-[var(--zk-primary)] italic font-serif">Three ways</span> to feast.
          </h2>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-6" style={{ perspective: 1200 }}>
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -10, rotateX: 4, rotateY: -4, scale: 1.02 }}
              style={{ transformStyle: "preserve-3d" }}
              className="group relative rounded-3xl bg-white p-8 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.2)] hover:shadow-[0_30px_70px_-20px_rgba(225,29,72,0.4)] transition-shadow border border-black/5"
              data-testid={`service-card-${i}`}
            >
              <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${s.accent} flex items-center justify-center text-white shadow-lg`}>
                <s.Icon className="h-7 w-7" />
              </div>
              <h3 className="font-heading mt-6 text-2xl font-black text-[var(--zk-ink)]">{s.title}</h3>
              <p className="mt-3 text-[var(--zk-muted)] leading-relaxed text-sm">{s.desc}</p>
              <span className="absolute top-6 right-6 font-heading font-black text-5xl text-[var(--zk-primary-soft)]">0{i + 1}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.t}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center gap-4 rounded-2xl bg-white border border-black/5 px-5 py-4"
            >
              <span className="h-10 w-10 rounded-full bg-[var(--zk-primary-soft)] text-[var(--zk-primary)] flex items-center justify-center shrink-0">
                <f.Icon className="h-5 w-5" />
              </span>
              <div>
                <div className="font-heading font-bold text-[var(--zk-ink)]">{f.t}</div>
                <div className="text-xs text-[var(--zk-muted)]">{f.s}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
