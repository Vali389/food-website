import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck, Wallet, CreditCard, Smartphone, MapPin } from "lucide-react";
import { useCart } from "../context/CartContext";
import SmartImage from "../components/SmartImage";

export default function CheckoutPage() {
  const { items, totals, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
    landmark: "",
    payment: "cod",
    instructions: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const update = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!/^[0-9]{10}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Enter a 10-digit number";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Invalid email";
    if (!form.address.trim()) e.address = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!/^[0-9]{6}$/.test(form.pincode)) e.pincode = "6-digit PIN";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    if (items.length === 0) return;
    setSubmitting(true);
    const orderId = `ZK${Date.now().toString().slice(-8)}`;
    const order = {
      id: orderId,
      items,
      totals,
      customer: form,
      placedAt: new Date().toISOString(),
    };
    localStorage.setItem("zk_last_order", JSON.stringify(order));
    setTimeout(() => {
      clear();
      navigate(`/order-success/${orderId}`);
    }, 900);
  };

  if (items.length === 0) {
    return (
      <main className="min-h-[80vh] pt-32 pb-20 flex items-center justify-center bg-[var(--zk-base)]" data-testid="empty-checkout">
        <div className="text-center max-w-md px-6">
          <h1 className="font-heading text-5xl font-black text-[var(--zk-ink)]">Your cart is empty</h1>
          <p className="mt-3 text-[var(--zk-muted)]">Add a biryani (or three) first.</p>
          <Link to="/" className="inline-flex mt-6 rounded-full bg-[var(--zk-primary)] text-white px-6 py-3 font-semibold text-sm hover:bg-[var(--zk-primary-hover)]" data-testid="back-home-from-empty">
            Browse menu
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-20 bg-[var(--zk-base)] min-h-screen" data-testid="checkout-page">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-[var(--zk-muted)] hover:text-[var(--zk-primary)]">
          <ArrowLeft className="h-4 w-4" /> Continue shopping
        </Link>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading mt-6 text-5xl md:text-7xl font-black tracking-tight text-[var(--zk-ink)]">
          Checkout
        </motion.h1>

        <div className="mt-10 grid lg:grid-cols-3 gap-8">
          <form onSubmit={onSubmit} className="lg:col-span-2 space-y-8" data-testid="checkout-form">
            <Section title="Contact" icon={<Smartphone className="h-4 w-4" />}>
              <Field label="Full name *" error={errors.name}>
                <input value={form.name} onChange={(e) => update("name", e.target.value)} data-testid="checkout-name" className={inputCls(errors.name)} placeholder="Aarav Sharma" />
              </Field>
              <Field label="Phone *" error={errors.phone}>
                <input value={form.phone} onChange={(e) => update("phone", e.target.value)} data-testid="checkout-phone" className={inputCls(errors.phone)} placeholder="9XXXXXXXXX" />
              </Field>
              <Field label="Email (optional)" error={errors.email}>
                <input value={form.email} onChange={(e) => update("email", e.target.value)} data-testid="checkout-email" className={inputCls(errors.email)} placeholder="you@example.com" />
              </Field>
            </Section>

            <Section title="Delivery address" icon={<MapPin className="h-4 w-4" />}>
              <Field label="Full address *" error={errors.address} full>
                <textarea rows={2} value={form.address} onChange={(e) => update("address", e.target.value)} data-testid="checkout-address" className={inputCls(errors.address)} placeholder="House / flat, street, area" />
              </Field>
              <Field label="City *" error={errors.city}>
                <input value={form.city} onChange={(e) => update("city", e.target.value)} data-testid="checkout-city" className={inputCls(errors.city)} placeholder="Bangalore" />
              </Field>
              <Field label="PIN code *" error={errors.pincode}>
                <input value={form.pincode} onChange={(e) => update("pincode", e.target.value)} data-testid="checkout-pincode" className={inputCls(errors.pincode)} placeholder="560001" />
              </Field>
              <Field label="Landmark (optional)" full>
                <input value={form.landmark} onChange={(e) => update("landmark", e.target.value)} data-testid="checkout-landmark" className={inputCls()} placeholder="Near metro station" />
              </Field>
              <Field label="Delivery instructions" full>
                <input value={form.instructions} onChange={(e) => update("instructions", e.target.value)} data-testid="checkout-instructions" className={inputCls()} placeholder="Ring the bell twice" />
              </Field>
            </Section>

            <Section title="Payment" icon={<Wallet className="h-4 w-4" />}>
              <div className="md:col-span-2 grid sm:grid-cols-3 gap-3">
                {[
                  { id: "cod", label: "Cash on delivery", Icon: Wallet, sub: "Pay when food arrives" },
                  { id: "upi", label: "UPI", Icon: Smartphone, sub: "GPay / PhonePe / Paytm" },
                  { id: "card", label: "Card", Icon: CreditCard, sub: "Credit / Debit card" },
                ].map((p) => (
                  <label
                    key={p.id}
                    data-testid={`payment-${p.id}`}
                    className={`relative cursor-pointer rounded-2xl border-2 p-4 transition-all ${
                      form.payment === p.id ? "border-[var(--zk-primary)] bg-[var(--zk-primary)]/5" : "border-black/10 bg-white hover:border-black/20"
                    }`}
                  >
                    <input type="radio" name="payment" className="sr-only" checked={form.payment === p.id} onChange={() => update("payment", p.id)} />
                    <p.Icon className="h-5 w-5 text-[var(--zk-primary)]" />
                    <div className="mt-2 font-heading font-bold text-[var(--zk-ink)]">{p.label}</div>
                    <div className="text-xs text-[var(--zk-muted)]">{p.sub}</div>
                  </label>
                ))}
              </div>
            </Section>

            <button
              type="submit"
              disabled={submitting}
              data-testid="place-order-btn"
              className="w-full rounded-full bg-[var(--zk-ink)] hover:bg-black text-white py-5 font-bold text-base shadow-2xl transition-all disabled:opacity-60"
            >
              {submitting ? "Placing order..." : `Place order — ₹${totals.grandTotal}`}
            </button>
            <p className="text-xs text-[var(--zk-muted)] text-center inline-flex items-center justify-center gap-1.5 w-full">
              <ShieldCheck className="h-3.5 w-3.5" /> Secure checkout. By placing this order you agree to our terms.
            </p>
          </form>

          <aside className="lg:col-span-1">
            <div className="sticky top-28 rounded-3xl bg-white border border-black/5 shadow-lg p-6 space-y-5" data-testid="order-summary">
              <h3 className="font-heading font-black text-xl text-[var(--zk-ink)]">Order summary</h3>
              <ul className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {items.map((it) => (
                  <li key={it.slug} className="flex gap-3 items-center">
                    <div className="h-14 w-14 rounded-xl overflow-hidden bg-[var(--zk-cream)] shrink-0">
                      <SmartImage src={it.image} fallback={it.fallback} alt={it.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-[var(--zk-ink)] truncate">{it.name}</div>
                      <div className="text-xs text-[var(--zk-muted)]">Qty {it.qty}</div>
                    </div>
                    <div className="text-sm font-bold text-[var(--zk-ink)]">₹{it.price * it.qty}</div>
                  </li>
                ))}
              </ul>
              <div className="h-px bg-black/5" />
              <div className="space-y-2 text-sm">
                <Row label="Subtotal" value={`₹${totals.subtotal}`} />
                <Row label="GST (5%)" value={`₹${totals.tax}`} />
                <Row label="Delivery" value={totals.delivery === 0 ? "FREE" : `₹${totals.delivery}`} />
              </div>
              <div className="h-px bg-black/10" />
              <div className="flex items-center justify-between">
                <span className="font-heading font-black text-lg text-[var(--zk-ink)]">Total</span>
                <span className="font-heading font-black text-2xl text-[var(--zk-primary)]" data-testid="checkout-grand-total">₹{totals.grandTotal}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

const inputCls = (err) =>
  `w-full rounded-2xl border ${err ? "border-red-500" : "border-black/10"} bg-white p-3.5 text-sm focus:outline-none focus:border-[var(--zk-primary)] focus:ring-4 focus:ring-[var(--zk-primary)]/10 transition-all`;

function Section({ title, icon, children }) {
  return (
    <div className="rounded-3xl bg-white border border-black/5 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--zk-primary)]/10 text-[var(--zk-primary)]">{icon}</span>
        <h2 className="font-heading font-bold text-lg text-[var(--zk-ink)]">{title}</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-4">{children}</div>
    </div>
  );
}

function Field({ label, error, children, full }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--zk-muted)] mb-1.5">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[var(--zk-muted)]">{label}</span>
      <span className="font-semibold text-[var(--zk-ink)]">{value}</span>
    </div>
  );
}
