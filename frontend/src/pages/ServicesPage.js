import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import { Smartphone, Globe, Truck, ChefHat, Calendar, Gift, ShieldCheck, Headphones } from "lucide-react";

const SERVICES = [
  { Icon: Smartphone, t: "Mobile App ordering", d: "Track your order live on our Android app with one-tap reorder, saved addresses and exclusive in-app deals." },
  { Icon: Globe, t: "Web App ordering", d: "Browse and order from any browser. No installs, no friction, just full-fat food on demand." },
  { Icon: Truck, t: "Lightning home delivery", d: "23+ partner kitchens, average 28-minute delivery, insulated boxes so every bite arrives piping hot." },
  { Icon: ChefHat, t: "Chef-crafted catering", d: "Hosting a wedding, office lunch or family reunion? We cater 50–5000 people with full setup." },
  { Icon: Calendar, t: "Pre-order & scheduled meals", d: "Plan your week's lunches in advance. Pick dates, pick dishes — we deliver, on time, every time." },
  { Icon: Gift, t: "Gift hampers & festive boxes", d: "Diwali sweets, Eid platters, anniversary boxes — curated, hand-packed and dispatched anywhere." },
  { Icon: ShieldCheck, t: "Corporate meal plans", d: "Daily lunches for your team with multi-cuisine variety, customizable menus and central billing." },
  { Icon: Headphones, t: "24×7 support", d: "Real humans answer in under 60 seconds. Refunds processed instantly if anything's not right." },
];

export default function ServicesPage() {
  return (
    <main className="pt-20 pb-20 bg-[var(--zk-base)]" data-testid="services-page">
      <PageHero
        eyebrow="Services"
        title="Everything"
        italic="food."
        subtitle="From a quick biryani to catering 5000 — we've got every craving handled."
        bgImage="https://images.pexels.com/photos/4669244/pexels-photo-4669244.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 mt-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" style={{ perspective: 1200 }}>
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 40, rotateY: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, rotateX: 4, rotateY: -3 }}
              style={{ transformStyle: "preserve-3d" }}
              className="rounded-3xl bg-white border border-black/5 p-6 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_55px_-15px_rgba(225,29,72,0.35)] transition-shadow"
              data-testid={`services-page-card-${i}`}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--zk-primary-soft)] text-[var(--zk-primary)]">
                <s.Icon className="h-6 w-6" />
              </span>
              <h3 className="font-heading mt-5 text-xl font-black text-[var(--zk-ink)]">{s.t}</h3>
              <p className="mt-2 text-sm text-[var(--zk-muted)] leading-relaxed">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
