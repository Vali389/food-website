import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Sparkles, Star, Volume2, VolumeX } from "lucide-react";

// Floating food chips (3D parallax)
const FLOAT = [
  { src: "/menu/hyderabadi-chicken-biryani.png", top: "8%", left: "6%", w: 150, delay: 0, dur: 5 },
  { src: "/menu/butter-chicken.png", top: "62%", left: "10%", w: 130, delay: 0.5, dur: 6 },
  { src: "/menu/kacchi-gosht-biryani.png", top: "20%", right: "8%", w: 170, delay: 0.8, dur: 5.5 },
  { src: "/menu/kulfi-falooda.png", top: "65%", right: "12%", w: 110, delay: 1.1, dur: 4.5 },
  { src: "/menu/chilli-paneer.png", top: "45%", left: "44%", w: 90, delay: 1.4, dur: 5 },
];

export default function Hero() {
  const ref = useRef(null);
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen w-full overflow-hidden text-white pt-20 bg-[#9f1239]"
      style={{ perspective: 1400 }}
      data-testid="hero-section"
    >
      {/* Sora 2 generated background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>
      {/* Background music (autoplay-friendly, controlled by toggle) */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
      />
      {/* Sound toggle */}
      <button
        onClick={() => {
          const a = audioRef.current;
          if (!a) return;
          if (a.paused) { a.volume = 0.45; a.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); }
          else { a.pause(); setPlaying(false); }
        }}
        data-testid="hero-sound-toggle"
        aria-label={playing ? "Mute background music" : "Play background music"}
        className="absolute top-24 right-6 lg:right-10 z-20 inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-2 text-white text-xs font-semibold uppercase tracking-wider hover:bg-white/25 transition"
      >
        {playing ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        {playing ? "Music on" : "Tap for music"}
      </button>

      {/* Red brand tint over video */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(225,29,72,0.25) 0%,rgba(159,18,57,0.4) 100%)" }} />
      {/* Vignette + dark scrim for legibility */}
      <div className="absolute inset-0 [background-image:radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0.55)_100%)]" />

      {/* Floating food 3D chips */}
      <div className="absolute inset-0 hidden md:block pointer-events-none" style={{ transformStyle: "preserve-3d" }}>
        {FLOAT.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.6, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.5 + f.delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ top: f.top, left: f.left, right: f.right, width: f.w }}
            className="absolute"
          >
            <motion.div
              animate={{ y: [0, -14, 0], rotate: [0, i % 2 ? -3 : 3, 0] }}
              transition={{ duration: f.dur, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-3xl overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] ring-4 ring-white/90"
            >
              <img src={f.src} alt="" className="block w-full aspect-square object-cover" />
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Main centered content */}
      <motion.div style={{ y: yText, opacity }} className="relative z-10 max-w-5xl mx-auto px-6 lg:px-10 min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-2 text-white text-xs uppercase tracking-[0.3em] font-semibold"
        >
          <Sparkles className="h-3.5 w-3.5" /> India's tastiest food delivery
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading mt-6 text-white text-6xl sm:text-7xl lg:text-[8.5rem] font-black tracking-tight leading-[0.9] drop-shadow-2xl"
        >
          Get ZipKaro
          <br />
          <span className="font-serif italic">Best Food</span>
          <br />
          Delivery, Fast.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-8 text-white/90 text-lg sm:text-xl max-w-2xl leading-relaxed"
        >
          Order biryanis, kebabs, mithai and more from 23+ chef-led kitchens. Fast home delivery, takeaway, online ordering — every dish piping hot.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center gap-4 justify-center"
        >
          <Link
            to="/products"
            data-testid="hero-order-now-btn"
            className="group inline-flex items-center gap-3 rounded-2xl bg-white text-[var(--zk-primary)] px-8 py-5 font-bold text-base shadow-[0_20px_50px_-12px_rgba(0,0,0,0.4)] hover:scale-[1.03] transition-all"
          >
            <Play className="h-5 w-5 fill-current" /> Order Online
          </Link>
          <Link
            to="/about"
            data-testid="hero-secondary-btn"
            className="inline-flex items-center gap-3 rounded-2xl bg-white/10 border-2 border-white/40 hover:bg-white/20 backdrop-blur-md text-white px-8 py-5 font-bold text-base transition-all"
          >
            Learn more <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-12 inline-flex items-center gap-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-5 py-3"
        >
          <div className="flex -space-x-2">
            {["#fde68a","#fca5a5","#86efac","#a5b4fc"].map((c) => <div key={c} className="h-7 w-7 rounded-full border-2 border-white" style={{ background: c }} />)}
          </div>
          <div className="flex items-center gap-1 text-white">
            {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current text-yellow-300" />)}
            <span className="ml-1.5 font-bold">4.9</span>
            <span className="text-white/70 text-xs ml-2">12,000+ happy foodies</span>
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/70 text-[10px] uppercase tracking-[0.35em] flex flex-col items-center gap-2">
        <span>scroll</span>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} className="h-8 w-[2px] bg-gradient-to-b from-white/80 to-transparent" />
      </div>
    </section>
  );
}
