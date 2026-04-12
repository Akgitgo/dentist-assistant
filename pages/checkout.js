import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import { useAuth } from "../utils/AuthContext";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import toast from "react-hot-toast";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

const CARD_STYLE = {
  style: {
    base: {
      color: "#f1f5f9",
      fontFamily: "'Cabinet Grotesk', system-ui, sans-serif",
      fontSize: "14px",
      fontWeight: "500",
      "::placeholder": { color: "#475569" },
      iconColor: "#10b981",
    },
    invalid: { color: "#ef4444", iconColor: "#ef4444" },
  },
};

const PRESETS = [
  { label: "Routine Checkup",  amount: 500,  icon: "🔍" },
  { label: "Teeth Cleaning",   amount: 800,  icon: "✨" },
  { label: "Cavity Filling",   amount: 1500, icon: "🦷" },
  { label: "Teeth Whitening",  amount: 3000, icon: "☀️" },
];

function CheckoutForm({ amount, description }) {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useAuth();
  const router = useRouter();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [cardReady, setCardReady] = useState(false);

  async function handlePay(e) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setProcessing(true);
    setError(null);
    try {
      const res = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, currency: "inr", uid: user.uid, description }),
      });
      const { clientSecret, error: apiErr } = await res.json();
      if (apiErr) throw new Error(apiErr);

      const { paymentIntent, error: stripeErr } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: { name: user.displayName, email: user.email },
        },
      });

      if (stripeErr) throw new Error(stripeErr.message);
      if (paymentIntent.status === "succeeded") {
        router.push(`/success?amount=${amount}&desc=${encodeURIComponent(description)}`);
      }
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setProcessing(false);
    }
  }

  return (
    <form onSubmit={handlePay} className="space-y-5">
      <div>
        <label className="label">Card Details</label>
        <div className="rounded-xl px-4 py-4 transition-all duration-200"
          style={{
            background: "var(--surface-2)",
            border: "1px solid var(--border)",
          }}>
          <CardElement options={CARD_STYLE} onChange={e => setCardReady(e.complete)} />
        </div>
        <p className="text-xs text-slate-600 mt-2 flex items-center gap-1.5">
          <span style={{ color: "var(--em-500)" }}>🔒</span>
          Payments are encrypted and secured by Stripe. We never store your card.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-xl text-sm"
          style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#fca5a5" }}>
          ⚠️ {error}
        </div>
      )}

      <button type="submit" disabled={!stripe || processing}
        className="btn-primary w-full py-4 text-sm rounded-2xl">
        {processing ? (
          <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Processing payment…</>
        ) : (
          `Pay ₹${amount.toLocaleString()} →`
        )}
      </button>

      {/* Test card hint */}
      <div className="p-4 rounded-xl" style={{ background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.15)" }}>
        <p className="text-xs font-bold text-em-500 mb-1.5">🧪 Test Mode</p>
        <p className="text-xs text-slate-500 leading-relaxed">
          Card: <span className="font-mono text-slate-400">4242 4242 4242 4242</span> ·
          Expiry: any future date · CVC: any 3 digits
        </p>
      </div>
    </form>
  );
}

export default function Checkout() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [amount, setAmount] = useState(500);
  const [description, setDescription] = useState("Routine Checkup");
  const [customAmount, setCustomAmount] = useState("");
  const [activePreset, setActivePreset] = useState(0);

  useEffect(() => { if (!loading && !user) router.push("/login"); }, [user, loading]);

  if (loading) return (
    <Layout><div className="flex items-center justify-center py-40">
      <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: "var(--em-500)" }} />
    </div></Layout>
  );

  return (
    <Layout>
      <div className="animate-fade-up max-w-lg mx-auto">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-em-500 mb-2">Payments</p>
          <h1 className="font-display text-3xl font-bold text-white">Make a Payment</h1>
          <p className="text-slate-500 mt-1">Securely pay for your dental services via Stripe.</p>
        </div>

        {/* Service selector */}
        <div className="card rounded-2xl mb-5">
          <h2 className="label mb-4">Select Service</h2>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {PRESETS.map((p, i) => (
              <button key={p.label} type="button"
                onClick={() => { setAmount(p.amount); setDescription(p.label); setCustomAmount(""); setActivePreset(i); }}
                className="p-3.5 rounded-xl text-left transition-all duration-200"
                style={{
                  background: activePreset === i && !customAmount ? "rgba(16,185,129,0.1)" : "var(--surface-2)",
                  border: `1px solid ${activePreset === i && !customAmount ? "rgba(16,185,129,0.4)" : "var(--border)"}`,
                  boxShadow: activePreset === i && !customAmount ? "0 0 16px rgba(16,185,129,0.08)" : "none",
                }}>
                <div className="text-xl mb-1.5">{p.icon}</div>
                <p className="text-xs font-semibold text-white mb-0.5">{p.label}</p>
                <p className="font-mono text-em-400 text-sm font-bold">₹{p.amount.toLocaleString()}</p>
              </button>
            ))}
          </div>
          <div>
            <label className="label">Custom Amount (₹)</label>
            <input className="input" type="number" placeholder="Enter amount…" min="1"
              value={customAmount}
              onChange={e => {
                setCustomAmount(e.target.value);
                setActivePreset(-1);
                if (e.target.value) { setAmount(parseInt(e.target.value, 10)); setDescription("Custom Dental Service"); }
              }} />
          </div>
        </div>

        {/* Summary banner */}
        <div className="rounded-2xl p-5 mb-5 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, var(--surface-2), var(--surface-3))", border: "1px solid rgba(16,185,129,0.2)" }}>
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10"
            style={{ background: "radial-gradient(circle,#10b981,transparent)", transform: "translate(30%,-30%)" }} />
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Paying for</p>
              <p className="font-semibold text-white">{description}</p>
              <p className="text-xs text-slate-500 mt-0.5">{user?.displayName}</p>
            </div>
            <p className="font-display text-4xl font-bold font-mono" style={{ color: "var(--em-400)" }}>
              ₹{amount.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Stripe form */}
        <div className="card rounded-2xl">
          <Elements stripe={stripePromise}>
            <CheckoutForm amount={amount} description={description} />
          </Elements>
        </div>
      </div>
    </Layout>
  );
}
