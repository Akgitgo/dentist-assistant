import Link from "next/link";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import { useEffect, useState } from "react";

export default function Success() {
  const { query } = useRouter();
  const amount = query.amount || 0;
  const desc = decodeURIComponent(query.desc || "Dental Service");
  const [txnId] = useState(`DA-${Date.now().toString(36).toUpperCase()}`);
  const [show, setShow] = useState(false);

  useEffect(() => { setTimeout(() => setShow(true), 100); }, []);

  const rows = [
    { label: "Transaction ID", val: txnId, mono: true },
    { label: "Amount Paid",    val: `₹${parseInt(amount).toLocaleString()}`, mono: true },
    { label: "Service",        val: desc },
    { label: "Date",           val: new Date().toLocaleDateString("en-IN", { dateStyle: "long" }) },
    { label: "Status",         val: "✓ Succeeded", green: true },
  ];

  return (
    <Layout>
      <div className={`max-w-md mx-auto text-center transition-all duration-700 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>

        {/* Success icon */}
        <div className="relative inline-flex mb-8">
          <div className="w-24 h-24 rounded-full flex items-center justify-center text-4xl relative z-10"
            style={{ background: "rgba(16,185,129,0.12)", border: "2px solid rgba(16,185,129,0.3)" }}>
            ✅
          </div>
          {/* Rings */}
          <div className="absolute inset-0 rounded-full animate-ping opacity-20"
            style={{ background: "rgba(16,185,129,0.4)", animationDuration: "1.5s" }} />
          <div className="absolute -inset-3 rounded-full border opacity-10"
            style={{ borderColor: "var(--em-500)" }} />
          <div className="absolute -inset-6 rounded-full border opacity-5"
            style={{ borderColor: "var(--em-500)" }} />
        </div>

        <h1 className="font-display text-4xl font-bold text-white mb-3">Payment Successful</h1>
        <p className="text-slate-400 mb-10 leading-relaxed">
          Your payment of <strong className="font-mono text-em-400">₹{parseInt(amount).toLocaleString()}</strong> for{" "}
          <strong className="text-white">{desc}</strong> was processed successfully.
        </p>

        {/* Receipt card */}
        <div className="card rounded-2xl mb-8 text-left relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg,transparent,var(--em-500),transparent)", opacity: 0.5 }} />
          <p className="label mb-4">Payment Receipt</p>
          <div className="space-y-3">
            {rows.map(row => (
              <div key={row.label} className="flex items-center justify-between py-2.5 border-b last:border-0"
                style={{ borderColor: "var(--border)" }}>
                <span className="text-sm text-slate-500">{row.label}</span>
                <span className={`text-sm font-semibold ${
                  row.green ? "text-em-400" : "text-white"
                } ${row.mono ? "font-mono" : ""}`}>
                  {row.val}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/appointments" className="btn-primary flex-1 py-3.5 rounded-2xl">
            View Appointments
          </Link>
          <Link href="/dashboard" className="btn-outline flex-1 py-3.5 rounded-2xl">
            Dashboard
          </Link>
        </div>

        <p className="text-xs text-slate-700 mt-6">
          A confirmation has been sent to {" "}
          <span className="text-slate-500">your registered email</span>.
        </p>
      </div>
    </Layout>
  );
}
