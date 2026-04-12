import Link from "next/link";

export default function Custom404() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: "var(--void)" }}>
      {/* Orbs */}
      <div className="mesh-orb w-96 h-96 opacity-10 -top-20 -left-20"
        style={{ background: "radial-gradient(circle,#10b981,transparent)" }} />
      <div className="mesh-orb w-80 h-80 opacity-8 -bottom-20 -right-20"
        style={{ background: "radial-gradient(circle,#f59e0b,transparent)" }} />

      <div className="relative z-10 text-center animate-fade-up">
        <p className="font-mono text-8xl font-bold mb-2"
          style={{ background: "linear-gradient(135deg,#10b981,#059669)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
          404
        </p>
        <div className="text-5xl mb-6 animate-float">🦷</div>
        <h1 className="font-display text-3xl font-bold text-white mb-3">
          This page needs a checkup
        </h1>
        <p className="text-slate-400 mb-10 max-w-sm">
          Looks like this page has gone missing. Let's get you back to where you need to be.
        </p>
        <div className="flex gap-3 justify-center">
          <Link href="/" className="btn-primary px-8 py-3.5 rounded-2xl">Go Home</Link>
          <Link href="/dashboard" className="btn-outline px-8 py-3.5 rounded-2xl">Dashboard</Link>
        </div>
      </div>
    </div>
  );
}
