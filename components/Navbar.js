import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useAuth } from "../utils/AuthContext";
import { signOutUser } from "../utils/firebase";
import toast from "react-hot-toast";

const ToothIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M12 2C8.5 2 6 4.5 6 7c0 1.5.5 2.8 1.3 3.8C5.9 12 5 13.9 5 16c0 3.3 2.7 6 6 6 .4 0 .7 0 1-.1.3.1.6.1 1 .1 3.3 0 6-2.7 6-6 0-2.1-.9-4-2.3-5.2C17.5 9.8 18 8.5 18 7c0-2.5-2.5-5-6-5z"/>
  </svg>
);

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: "▦" },
  { href: "/booking", label: "Book", icon: "＋" },
  { href: "/appointments", label: "Appointments", icon: "◷" },
  { href: "/profile", label: "Profile", icon: "◉" },
];
const adminLinks = [
  { href: "/admin", label: "Admin", icon: "⚙" },
];

export default function Navbar() {
  const { user, profile } = useAuth();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const isAdmin = profile?.role === "admin";
  const links = [...navLinks, ...(isAdmin ? adminLinks : [])];

  async function handleSignOut() {
    await signOutUser();
    toast.success("Signed out");
    router.push("/");
  }

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "glass border-b" : "bg-transparent"
        }`}
        style={{ borderColor: "var(--border)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-black transition-all duration-300 group-hover:scale-105"
              style={{ background: "linear-gradient(135deg, #10b981, #059669)", boxShadow: "0 0 16px rgba(16,185,129,0.35)" }}>
              <ToothIcon />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-display font-bold text-white text-lg tracking-tight">DentAssist</span>
              <span className="text-xs font-bold px-1.5 py-0.5 rounded font-mono"
                style={{ background:"rgba(16,185,129,0.15)", color:"var(--em-400)", border:"1px solid rgba(16,185,129,0.25)" }}>
                PRO
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          {user && (
            <div className="hidden md:flex items-center gap-1">
              {links.map((l) => {
                const active = router.pathname === l.href || router.pathname.startsWith(l.href + "/");
                return (
                  <Link key={l.href} href={l.href}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 flex items-center gap-1.5 ${
                      active
                        ? "text-em-400 bg-white/5"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }`}
                  >
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-em-500 flex-shrink-0" />}
                    {l.label}
                  </Link>
                );
              })}
            </div>
          )}

          {/* Right */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link href="/booking"
                  className="hidden sm:flex btn-primary text-xs py-2 px-4 gap-1.5">
                  <span className="text-base leading-none">+</span> Book Now
                </Link>

                <div className="relative">
                  <button onClick={() => setDropOpen(!dropOpen)}
                    className="flex items-center gap-2 p-1 rounded-xl hover:bg-white/5 transition-colors">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="" className="w-8 h-8 rounded-lg object-cover ring-1"
                        style={{ ringColor: "var(--em-600)" }} />
                    ) : (
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm"
                        style={{ background: "linear-gradient(135deg,#10b981,#059669)", color: "#fff" }}>
                        {user.displayName?.[0]}
                      </div>
                    )}
                    <svg className="w-3.5 h-3.5 text-slate-500 hidden sm:block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                    </svg>
                  </button>

                  {dropOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-2xl py-2 animate-fade-in z-50"
                      style={{ background:"var(--surface-2)", border:"1px solid var(--border-bright)", boxShadow:"0 16px 48px rgba(0,0,0,0.6)" }}>
                      <div className="px-4 py-3 border-b" style={{ borderColor:"var(--border)" }}>
                        <p className="text-xs text-slate-500 mb-0.5">Signed in as</p>
                        <p className="text-sm font-semibold text-white truncate">{user.displayName}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                        {isAdmin && <span className="badge badge-gold mt-1.5">Admin</span>}
                      </div>
                      {[
                        { href:"/profile", label:"My Profile" },
                        { href:"/appointments", label:"Appointments" },
                        { href:"/checkout", label:"Make Payment" },
                      ].map(item => (
                        <Link key={item.href} href={item.href}
                          onClick={() => setDropOpen(false)}
                          className="flex items-center px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">
                          {item.label}
                        </Link>
                      ))}
                      <div className="border-t mt-1" style={{ borderColor:"var(--border)" }} />
                      <button onClick={() => { setDropOpen(false); handleSignOut(); }}
                        className="w-full text-left flex items-center px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-colors mt-1">
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>

                <button onClick={() => setMobileOpen(!mobileOpen)}
                  className="md:hidden p-2 text-slate-400 hover:text-white">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {mobileOpen
                      ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                      : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>}
                  </svg>
                </button>
              </>
            ) : (
              <Link href="/login" className="btn-primary text-sm">Sign In →</Link>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && user && (
          <div className="md:hidden border-t animate-fade-in" style={{ borderColor:"var(--border)", background:"var(--surface)" }}>
            <div className="px-4 py-3 space-y-1">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    router.pathname === l.href ? "text-em-400 bg-white/5" : "text-slate-400"
                  }`}>
                  {l.label}
                </Link>
              ))}
              <button onClick={handleSignOut}
                className="w-full text-left px-4 py-2.5 text-sm text-red-400 rounded-xl">
                Sign Out
              </button>
            </div>
          </div>
        )}
      </nav>
      {/* Spacer for fixed nav */}
      <div className="h-16" />
    </>
  );
}
