import Link from "next/link";
import { useAuth } from "../utils/AuthContext";
import { useEffect, useRef } from "react";
import { useRouter } from "next/router";

const services = [
  { name: "Routine Checkup", price: "₹500", time: "30 min", icon: "🔍" },
  { name: "Teeth Cleaning", price: "₹800", time: "45 min", icon: "✨" },
  { name: "Cavity Filling", price: "₹1,500", time: "60 min", icon: "🦷" },
  { name: "Root Canal", price: "₹5,000", time: "90 min", icon: "⚕️" },
  { name: "Teeth Whitening", price: "₹3,000", time: "60 min", icon: "☀️" },
  { name: "Braces Consult", price: "₹700", time: "45 min", icon: "😁" },
];

const stats = [
  { val: "2,400+", label: "Patients Served" },
  { val: "99%", label: "Satisfaction Rate" },
  { val: "15+", label: "Years of Care" },
  { val: "0", label: "Monthly Cost (Spark)" },
];

const steps = [
  { n: "01", title: "Sign In", body: "One click with your Google account. No passwords, no forms." },
  { n: "02", title: "Book", body: "Pick your service, preferred doctor, and a time that works for you." },
  { n: "03", title: "Pay & Track", body: "Pay securely online. Track your visit status in real time." },
];

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) router.push("/dashboard");
  }, [user, loading]);

  return (
    <div style={{ background: "var(--void)", color: "var(--text-primary)" }}>
      {/* NAV */}
      <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 h-16 glass border-b" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background:"linear-gradient(135deg,#10b981,#059669)", boxShadow:"0 0 16px rgba(16,185,129,0.3)" }}>
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
              <path d="M12 2C8.5 2 6 4.5 6 7c0 1.5.5 2.8 1.3 3.8C5.9 12 5 13.9 5 16c0 3.3 2.7 6 6 6 .4 0 .7 0 1-.1.3.1.6.1 1 .1 3.3 0 6-2.7 6-6 0-2.1-.9-4-2.3-5.2C17.5 9.8 18 8.5 18 7c0-2.5-2.5-5-6-5z"/>
            </svg>
          </div>
          <span className="font-display font-bold text-white text-lg">DentAssist <em className="not-italic" style={{ color:"var(--em-400)" }}>Pro</em></span>
        </div>
        <div className="flex items-center gap-3">
          <a href="#services" className="btn-ghost text-sm hidden sm:flex">Services</a>
          <Link href="/login" className="btn-primary text-sm">Get Started →</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden pt-16">
        {/* Orbs */}
        <div className="mesh-orb w-[600px] h-[600px] opacity-20"
          style={{ background:"radial-gradient(circle,#10b981,transparent)", top:"-10%", left:"-10%", animation:"orbFloat 12s ease-in-out infinite" }} />
        <div className="mesh-orb w-[500px] h-[500px] opacity-10"
          style={{ background:"radial-gradient(circle,#f59e0b,transparent)", bottom:"-5%", right:"-5%", animation:"orbFloat 16s ease-in-out infinite reverse" }} />

        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage:"linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px)", backgroundSize:"60px 60px" }} />

        <div className="relative z-10 max-w-4xl mx-auto text-center stagger">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 animate-fade-up"
            style={{ background:"rgba(16,185,129,0.1)", border:"1px solid rgba(16,185,129,0.2)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-em-500 animate-pulse-glow" />
            <span className="text-xs font-bold tracking-widest uppercase text-em-400">Now Open</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] mb-6 animate-fade-up">
            Your Smile,<br />
            <span className="gradient-text italic">Brilliantly Managed.</span>
          </h1>

          <p className="text-lg text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed animate-fade-up">
            The private dental portal for modern clinics. Book appointments, pay online, and track your health — all secured by Google OAuth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up">
            <Link href="/login"
              className="inline-flex items-center justify-center gap-3 bg-white text-void font-bold px-8 py-4 rounded-2xl text-sm hover:bg-slate-100 transition-all hover:scale-[1.02] shadow-xl">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </Link>
            <a href="#services" className="btn-outline px-8 py-4 rounded-2xl text-sm">
              View Services ↓
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float opacity-40">
          <div className="w-5 h-8 rounded-full border border-slate-600 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-slate-500" style={{ animation:"orbFloat 1.5s ease-in-out infinite" }} />
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-y" style={{ borderColor:"var(--border)", background:"var(--surface)" }}>
        <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="font-display text-3xl font-bold gradient-text-em mb-1">{s.val}</p>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-widest uppercase text-em-500 mb-3">How It Works</p>
          <h2 className="font-display text-4xl font-bold text-white">From Sign-in to Smile</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6 stagger">
          {steps.map((s) => (
            <div key={s.n} className="card card-hover relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background:"linear-gradient(90deg,transparent,var(--em-500),transparent)" }} />
              <p className="font-mono text-5xl font-bold mb-4 opacity-20" style={{ color:"var(--em-400)" }}>{s.n}</p>
              <h3 className="font-display text-xl font-bold text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 px-4" style={{ background:"var(--surface)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-widest uppercase text-em-500 mb-3">Services & Pricing</p>
            <h2 className="font-display text-4xl font-bold text-white">Transparent. Always.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <div key={i} className="card card-hover flex items-center gap-4 group">
                <div className="text-3xl w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background:"var(--surface-2)" }}>
                  {s.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm mb-0.5">{s.name}</p>
                  <p className="text-xs text-slate-500">{s.time}</p>
                </div>
                <p className="font-mono font-bold text-em-400 text-sm flex-shrink-0">{s.price}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/login" className="btn-primary px-10 py-3.5 text-sm rounded-2xl">
              Book an Appointment →
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-24 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-widest uppercase text-em-500 mb-3">Built Different</p>
          <h2 className="font-display text-4xl font-bold text-white">Why DentAssist Pro?</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-5 stagger">
          {[
            { icon:"🔐", t:"Google OAuth", d:"No passwords. Instant secure sign-in. Up to 40+ users on the same free Firebase plan." },
            { icon:"💳", t:"Direct Stripe Payments", d:"Payments go straight to your clinic account. Zero commission. No marketplace middleman." },
            { icon:"⚙️", t:"Admin Superpower", d:"Full control panel — update appointment status, manage patients, moderate reviews in one place." },
            { icon:"🛡️", t:"Your Data, Your Rules", d:"Firestore security rules ensure patients can only ever see their own records." },
            { icon:"📱", t:"Mobile-First UI", d:"Looks stunning on every screen. Designed for both doctors checking on desktop and patients booking on phone." },
            { icon:"🆓", t:"₹0/Month to Run", d:"Firebase Spark + Vercel free tier easily handles 30–50 users. No server bills, ever." },
          ].map((f, i) => (
            <div key={i} className="card card-hover flex gap-4 group">
              <div className="text-2xl w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background:"var(--surface-2)" }}>
                {f.icon}
              </div>
              <div>
                <p className="font-semibold text-white mb-1">{f.t}</p>
                <p className="text-sm text-slate-400 leading-relaxed">{f.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 relative overflow-hidden" style={{ background:"var(--surface)" }}>
        <div className="mesh-orb w-96 h-96 opacity-20" style={{ background:"radial-gradient(circle,#10b981,transparent)", top:"-50%", left:"50%", transform:"translateX(-50%)" }} />
        <div className="relative z-10 text-center max-w-xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-white mb-4">Ready for the future of dental care?</h2>
          <p className="text-slate-400 mb-8">Sign in with Google and book your first appointment in under 2 minutes.</p>
          <Link href="/login"
            className="inline-flex items-center gap-3 bg-white text-void font-bold px-10 py-4 rounded-2xl text-sm hover:bg-slate-100 transition-all hover:scale-[1.02] shadow-2xl">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Get Started — It's Free
          </Link>
        </div>
      </section>

      <footer className="py-8 text-center text-xs border-t" style={{ borderColor:"var(--border)", color:"var(--text-muted)", background:"var(--void)" }}>
        © {new Date().getFullYear()} DentAssist Pro · Built on Next.js + Firebase + Stripe
      </footer>
    </div>
  );
}
