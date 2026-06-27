import { motion } from "framer-motion";

// Re-usable red hero banner used by Products / Services / About / Contact pages.
// Bg is a solid red gradient + faded food image overlay.
export default function PageHero({ eyebrow, title, italic, suffix, subtitle, bgImage, children }) {
  return (
    <section
      className="relative overflow-hidden text-white"
      style={{ background: "linear-gradient(135deg,#e11d48 0%,#be123c 55%,#9f1239 100%)" }}
      data-testid="page-hero"
    >
      {bgImage && (
        <div
          className="absolute inset-0 opacity-30 mix-blend-overlay"
          style={{ backgroundImage: `url('${bgImage}')`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
      )}
      <div className="absolute inset-0 [background-image:radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.25),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.35),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          {eyebrow && (
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-1.5 text-xs uppercase tracking-[0.3em] font-semibold">
              {eyebrow}
            </div>
          )}
          <h1 className="font-heading mt-5 text-5xl sm:text-6xl lg:text-8xl font-black tracking-tight leading-[0.9] drop-shadow-xl">
            {title}{italic && <> <span className="font-serif italic">{italic}</span></>}{suffix}
          </h1>
          {subtitle && <p className="mt-5 text-lg text-white/85 max-w-2xl leading-relaxed">{subtitle}</p>}
          {children}
        </motion.div>
      </div>
    </section>
  );
}
