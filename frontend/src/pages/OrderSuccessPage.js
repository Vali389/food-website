import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Home as HomeIcon, MapPin, Clock, Phone } from "lucide-react";

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("zk_last_order");
      if (raw) {
        const o = JSON.parse(raw);
        if (o.id === id) setOrder(o);
      }
    } catch {}
  }, [id]);

  return (
    <main className="pt-28 pb-20 bg-[var(--zk-base)] min-h-screen" data-testid="order-success-page">
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", damping: 14, stiffness: 200, delay: 0.1 }}
          className="mx-auto h-24 w-24 rounded-full bg-[var(--zk-primary)] flex items-center justify-center shadow-2xl shadow-[var(--zk-primary)]/40"
        >
          <Check className="h-12 w-12 text-white" strokeWidth={3} />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-heading mt-8 text-center text-5xl md:text-7xl font-black tracking-tight text-[var(--zk-ink)]"
        >
          Order placed!
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-4 text-center text-lg text-[var(--zk-muted)]"
        >
          Our chefs just got to work. We'll deliver hot to your doorstep.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mt-10 rounded-3xl bg-white border border-black/5 shadow-xl overflow-hidden"
        >
          <div className="px-6 py-5 bg-[var(--zk-ink)] text-white flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-white/60">Order ID</div>
              <div className="font-heading font-black text-xl" data-testid="order-id">#{id}</div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider rounded-full bg-[var(--zk-primary)] px-3 py-1.5 font-bold">
              <Clock className="h-3.5 w-3.5" /> ETA ~30 min
            </span>
          </div>

          {order ? (
            <div className="p-6 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 rounded-2xl bg-[var(--zk-cream)] p-4">
                  <MapPin className="h-4 w-4 text-[var(--zk-primary)] mt-0.5" />
                  <div className="text-sm">
                    <div className="font-bold text-[var(--zk-ink)]">{order.customer.name}</div>
                    <div className="text-[var(--zk-muted)] mt-0.5">{order.customer.address}, {order.customer.city} — {order.customer.pincode}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-[var(--zk-cream)] p-4">
                  <Phone className="h-4 w-4 text-[var(--zk-primary)] mt-0.5" />
                  <div className="text-sm">
                    <div className="font-bold text-[var(--zk-ink)]">{order.customer.phone}</div>
                    <div className="text-[var(--zk-muted)] mt-0.5 uppercase tracking-wider text-xs">Payment: {order.customer.payment}</div>
                  </div>
                </div>
              </div>

              <div className="h-px bg-black/5" />
              <ul className="space-y-2 text-sm">
                {order.items.map((i) => (
                  <li key={i.slug} className="flex justify-between" data-testid={`order-item-${i.slug}`}>
                    <span className="text-[var(--zk-ink)]">{i.qty} × {i.name}</span>
                    <span className="font-semibold text-[var(--zk-ink)]">₹{i.qty * i.price}</span>
                  </li>
                ))}
              </ul>
              <div className="h-px bg-black/5" />
              <div className="flex items-center justify-between">
                <span className="font-heading font-black text-xl text-[var(--zk-ink)]">Paid</span>
                <span className="font-heading font-black text-3xl text-[var(--zk-primary)]">₹{order.totals.grandTotal}</span>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-sm text-[var(--zk-muted)]">Order receipt unavailable in this session.</div>
          )}
        </motion.div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" data-testid="success-home-link" className="rounded-full bg-[var(--zk-primary)] hover:bg-[var(--zk-primary-hover)] text-white px-7 py-4 font-semibold text-sm inline-flex items-center gap-2 justify-center shadow-lg">
            <HomeIcon className="h-4 w-4" /> Back home
          </Link>
          <Link to="/category/biryani" className="rounded-full bg-white border border-black/10 text-[var(--zk-ink)] px-7 py-4 font-semibold text-sm hover:bg-black/5">
            Order another biryani
          </Link>
        </div>
      </div>
    </main>
  );
}
