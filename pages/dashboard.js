import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Layout from "../components/Layout";
import { useAuth } from "../utils/AuthContext";
import { getUserAppointments, getUserPayments } from "../utils/firebase";

const STATUS_BADGE = {
  pending:   "badge-gold",
  confirmed: "badge-em",
  completed: "badge-blue",
  cancelled: "badge-red",
};

function StatCard({ label, value, sub, icon, accent = "#10b981" }) {
  return (
    <div className="card stat-line relative overflow-hidden group card-hover" style={{ "--line-color": accent }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background:`linear-gradient(90deg,transparent,${accent},transparent)`, opacity:0.5 }} />
      <div className="absolute top-4 right-4 text-2xl opacity-20 group-hover:opacity-40 transition-opacity">{icon}</div>
      <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color:"var(--text-muted)" }}>{label}</p>
      <p className="font-display text-3xl font-bold text-white mb-1">{value}</p>
      {sub && <p className="text-xs text-slate-500">{sub}</p>}
    </div>
  );
}

function QuickAction({ href, icon, label, desc, badge }) {
  return (
    <Link href={href} className="card card-hover flex items-center gap-4 group">
      <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-all group-hover:scale-110"
        style={{ background:"var(--surface-2)" }}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-white text-sm">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
      </div>
      {badge && <span className={`badge ${badge.cls} flex-shrink-0`}>{badge.text}</span>}
      <svg className="w-4 h-4 text-slate-600 group-hover:text-em-400 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
      </svg>
    </Link>
  );
}

export default function Dashboard() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [appointments, setAppointments] = useState([]);
  const [payments, setPayments] = useState([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => { if (!loading && !user) router.push("/login"); }, [user, loading]);

  useEffect(() => {
    if (!user) return;
    Promise.all([getUserAppointments(user.uid), getUserPayments(user.uid)]).then(([a, p]) => {
      setAppointments(a);
      setPayments(p);
      setFetching(false);
    });
  }, [user]);

  if (loading || fetching) return (
    <Layout><div className="flex items-center justify-center py-40">
      <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor:"var(--em-500)" }} />
    </div></Layout>
  );

  const upcoming = appointments.filter(a => !["completed","cancelled"].includes(a.status));
  const completed = appointments.filter(a => a.status === "completed");
  const totalPaid = payments.reduce((s, p) => s + (p.amount || 0), 0);
  const nextAppt = upcoming[0];

  return (
    <Layout wide>
      <div className="animate-fade-up">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-10">
          <div className="relative">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="" className="w-16 h-16 rounded-2xl object-cover"
                style={{ boxShadow:"0 0 0 2px var(--em-600), 0 0 20px rgba(16,185,129,0.2)" }} />
            ) : (
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white"
                style={{ background:"linear-gradient(135deg,#10b981,#059669)" }}>
                {user?.displayName?.[0]}
              </div>
            )}
            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-void"
              style={{ background:"var(--em-500)", borderColor:"var(--void)" }} />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Good to see you, {user?.displayName?.split(" ")[0]}
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              {profile?.role === "admin"
                ? <span className="badge badge-gold">Administrator</span>
                : <span>Patient portal · <span className="text-slate-500">{user?.email}</span></span>
              }
            </p>
          </div>
          <div className="sm:ml-auto flex gap-3">
            <Link href="/booking" className="btn-primary">+ Book Visit</Link>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 stagger">
          <StatCard label="Total Visits" value={appointments.length} icon="📅" sub="All time" />
          <StatCard label="Upcoming" value={upcoming.length} icon="⏳" sub="Scheduled" accent="#f59e0b" />
          <StatCard label="Completed" value={completed.length} icon="✅" sub="Finished" accent="#3b82f6" />
          <StatCard label="Total Paid" value={`₹${totalPaid.toLocaleString()}`} icon="💳" sub="Via Stripe" accent="#8b5cf6" />
        </div>

        {/* Next appointment banner */}
        {nextAppt && (
          <div className="rounded-2xl mb-8 p-6 relative overflow-hidden"
            style={{ background:"linear-gradient(135deg, var(--surface-2), var(--surface-3))", border:"1px solid rgba(16,185,129,0.2)", boxShadow:"0 0 40px rgba(16,185,129,0.06)" }}>
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10"
              style={{ background:"radial-gradient(circle,#10b981,transparent)", transform:"translate(30%,-30%)" }} />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-widest text-em-500 mb-2">Next Appointment</p>
                <p className="font-display text-2xl font-bold text-white">{nextAppt.service}</p>
                <p className="text-slate-400 text-sm mt-1.5">
                  {new Date(nextAppt.date).toLocaleDateString("en-IN",{dateStyle:"long"})} · {nextAppt.time}
                </p>
                <p className="text-slate-500 text-sm">{nextAppt.doctor}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`badge ${STATUS_BADGE[nextAppt.status] || "badge-gray"} text-sm px-3 py-1.5`}>
                  {nextAppt.status}
                </span>
                {nextAppt.price && (
                  <span className="font-mono font-bold text-em-400">₹{nextAppt.price.toLocaleString()}</span>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent appointments */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-bold text-lg text-white">Recent Appointments</h2>
              <Link href="/appointments" className="text-xs font-semibold text-em-500 hover:text-em-400 transition-colors">
                View all →
              </Link>
            </div>

            {appointments.length === 0 ? (
              <div className="card rounded-2xl text-center py-16">
                <div className="text-4xl mb-4 animate-float">🦷</div>
                <p className="font-semibold text-white mb-2">No appointments yet</p>
                <p className="text-sm text-slate-400 mb-6">Book your first visit to get started.</p>
                <Link href="/booking" className="btn-primary">Book Now</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {appointments.slice(0, 6).map((a, i) => (
                  <div key={a.id} className="card py-4 flex items-center gap-4 card-hover animate-fade-up"
                    style={{ animationDelay:`${i*60}ms` }}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                      style={{ background:"var(--surface-2)" }}>
                      🦷
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-white text-sm truncate">{a.service}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{a.date} · {a.time} · {a.doctor?.split(" ").slice(-1)[0]}</p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      {a.price && <span className="font-mono text-xs text-slate-500">₹{a.price.toLocaleString()}</span>}
                      <span className={`badge ${STATUS_BADGE[a.status] || "badge-gray"}`}>{a.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick actions */}
          <div>
            <h2 className="font-display font-bold text-lg text-white mb-5">Quick Actions</h2>
            <div className="space-y-3">
              <QuickAction href="/booking"     icon="📅" label="Book Appointment" desc="Schedule a new visit" />
              <QuickAction href="/profile"     icon="👤" label="Edit Profile"     desc="Update your details" />
              <QuickAction href="/checkout"    icon="💳" label="Pay Now"          desc="Settle outstanding bills" />
              <QuickAction href="/appointments" icon="📋" label="All Appointments" desc="View full history"
                badge={upcoming.length > 0 ? { text: upcoming.length, cls:"badge-em" } : null} />
              {profile?.role === "admin" && (
                <QuickAction href="/admin" icon="⚙️" label="Admin Panel" desc="Manage practice" badge={{ text:"Admin", cls:"badge-gold" }} />
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
