import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Invalid email";
    if (!form.message.trim()) err.message = "Required";
    setErrors(err);
    if (Object.keys(err).length) return;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <main className="pt-20 pb-20 bg-[var(--zk-base)]" data-testid="contact-page">
      <PageHero
        eyebrow="Contact"
        title="Say"
        italic="hello."
        subtitle="Catering enquiry, feedback or just craving a chat about biryani — we'd love to hear from you."
        bgImage="https://images.pexels.com/photos/4331491/pexels-photo-4331491.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 mt-16 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-4">
          {[
            { Icon: Phone, t: "Call us", v: "+91 90000 12345", s: "Mon–Sun, 10AM–11PM" },
            { Icon: Mail, t: "Email us", v: "hello@zipkaro.store", s: "Replies within 2 hours" },
            { Icon: MapPin, t: "Visit us", v: "Bangalore • Mumbai • Delhi", s: "23+ partner kitchens" },
            { Icon: Clock, t: "Hours", v: "11AM – 11PM, every day", s: "Including holidays" },
          ].map((c, i) => (
            <motion.div
              key={c.t}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-white border border-black/5 p-5 flex items-start gap-4 shadow-sm"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--zk-primary-soft)] text-[var(--zk-primary)] shrink-0">
                <c.Icon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-[var(--zk-muted)] font-semibold">{c.t}</div>
                <div className="font-heading font-black text-lg text-[var(--zk-ink)]">{c.v}</div>
                <div className="text-xs text-[var(--zk-muted)] mt-0.5">{c.s}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          data-testid="contact-form"
          className="lg:col-span-7 rounded-3xl bg-white border border-black/5 p-8 shadow-lg space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[var(--zk-muted)] mb-1.5">Name *</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                data-testid="contact-name"
                className={`w-full rounded-2xl border ${errors.name ? "border-red-500" : "border-black/10"} bg-[var(--zk-cream)] p-3.5 text-sm focus:outline-none focus:border-[var(--zk-primary)] focus:ring-4 focus:ring-[var(--zk-primary)]/10`}
                placeholder="Aarav Sharma"
              />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[var(--zk-muted)] mb-1.5">Email *</label>
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                data-testid="contact-email"
                className={`w-full rounded-2xl border ${errors.email ? "border-red-500" : "border-black/10"} bg-[var(--zk-cream)] p-3.5 text-sm focus:outline-none focus:border-[var(--zk-primary)] focus:ring-4 focus:ring-[var(--zk-primary)]/10`}
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
            </div>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[var(--zk-muted)] mb-1.5">Phone</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              data-testid="contact-phone"
              className="w-full rounded-2xl border border-black/10 bg-[var(--zk-cream)] p-3.5 text-sm focus:outline-none focus:border-[var(--zk-primary)] focus:ring-4 focus:ring-[var(--zk-primary)]/10"
              placeholder="9XXXXXXXXX"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[var(--zk-muted)] mb-1.5">Message *</label>
            <textarea
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              data-testid="contact-message"
              className={`w-full rounded-2xl border ${errors.message ? "border-red-500" : "border-black/10"} bg-[var(--zk-cream)] p-3.5 text-sm focus:outline-none focus:border-[var(--zk-primary)] focus:ring-4 focus:ring-[var(--zk-primary)]/10`}
              placeholder="Tell us about your enquiry..."
            />
            {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
          </div>
          <button
            type="submit"
            data-testid="contact-submit"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--zk-primary)] hover:bg-[var(--zk-primary-hover)] text-white px-7 py-4 font-semibold text-sm shadow-lg shadow-[var(--zk-primary)]/30 transition-all hover:scale-[1.02]"
          >
            <Send className="h-4 w-4" /> Send message
          </button>
          {sent && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 rounded-2xl bg-green-50 border border-green-200 p-3 text-sm text-green-700"
              data-testid="contact-success"
            >
              <CheckCircle2 className="h-4 w-4" />
              Message sent — we'll get back to you within 2 hours.
            </motion.div>
          )}
        </motion.form>
      </section>
    </main>
  );
}
