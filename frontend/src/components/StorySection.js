import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section className="relative py-32 bg-[var(--zk-ink)] text-white overflow-hidden" data-testid="story-section">
      <div className="absolute inset-0 [background-image:radial-gradient(circle_at_30%_30%,rgba(226,83,38,0.25),transparent_50%),radial-gradient(circle_at_70%_70%,rgba(232,170,66,0.18),transparent_50%)]" />
      <div className="relative max-w-6xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 space-y-6"
        >
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-[var(--zk-accent)] font-semibold">
            Our story
          </span>
          <h2 className="font-heading text-5xl md:text-7xl font-black tracking-tight leading-[0.95]">
            From a single copper handi to <span className="text-[var(--zk-primary)] italic font-serif">12,000 daily</span> dum-cooked orders.
          </h2>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl">
            We started in 1998 with one rule: never compromise on slow-cooking. Today, every biryani still rests for hours on coal-fired dum, every kebab is char-grilled in clay tandoors, and every mithai is made fresh that morning.
          </p>
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
            {[
              { v: "26+", l: "Years of dum" },
              { v: "18", l: "Master chefs" },
              { v: "100%", l: "Halal sourced" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-heading text-4xl font-black text-[var(--zk-accent)]">{s.v}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-white/60 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 6 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">
            <img
              src="https://images.pexels.com/photos/4669244/pexels-photo-4669244.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720"
              alt="Chef plating"
              className="h-full w-full object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="absolute -bottom-6 -left-6 bg-white text-[var(--zk-ink)] rounded-2xl p-5 shadow-2xl max-w-[260px]"
          >
            <div className="text-xs uppercase tracking-[0.25em] text-[var(--zk-primary)] font-semibold">Slow-cooked</div>
            <div className="font-heading font-black text-xl mt-1 leading-tight">6 hours on coal-fire dum</div>
            <div className="text-xs text-[var(--zk-muted)] mt-1">Sealed handi, zero shortcuts.</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
