import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Layout from "../../components/Layout";
import { useAuth } from "../../utils/AuthContext";
import { getAllAppointments, getAllUsers, getAllReviews, updateAppointment } from "../../utils/firebase";
import toast from "react-hot-toast";

const STATUS_BADGE = { pending:"badge-gold", confirmed:"badge-em", completed:"badge-blue", cancelled:"badge-red" };
const STATUSES = ["pending","confirmed","completed","cancelled"];

export default function AdminDashboard() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!loading) {
      if (!user) return router.push("/login");
      if (profile && profile.role !== "admin") return router.push("/dashboard");
    }
  }, [user, profile, loading]);

  useEffect(() => {
    if (!user || profile?.role !== "admin") return;
    Promise.all([getAllAppointments(), getAllUsers(), getAllReviews()]).then(([a, u, r]) => {
      setAppointments(a); setUsers(u); setReviews(r); setFetching(false);
    });
  }, [user, profile]);

  async function handleStatus(id, status) {
    await updateAppointment(id, { status });
    toast.success(`Status → ${status}`);
    setAppointments(prev => prev.map(a => a.id===id ? {...a,status} : a));
  }

  if (loading || fetching) return <Layout><div className="flex items-center justify-center py-40"><div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor:"var(--em-500)" }}/></div></Layout>;

  const pending = appointments.filter(a=>a.status==="pending").length;
  const todayStr = new Date().toISOString().split("T")[0];
  const todayAppts = appointments.filter(a=>a.date===todayStr).length;
  const pendingRevs = reviews.filter(r=>!r.approved).length;
  const patients = users.filter(u=>u.role!=="admin").length;

  const statCards = [
    { label:"Total Patients", val:patients, icon:"👥", accent:"#10b981" },
    { label:"Total Appointments", val:appointments.length, icon:"📅", accent:"#3b82f6", sub:`${todayAppts} today` },
    { label:"Pending Confirm", val:pending, icon:"⏳", accent:"#f59e0b" },
    { label:"Reviews to Approve", val:pendingRevs, icon:"⭐", accent:"#8b5cf6" },
  ];

  return (
    <Layout wide>
      <div className="animate-fade-up">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-em-500 mb-2">Admin</p>
          <h1 className="font-display text-3xl font-bold text-white">Practice Overview</h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 stagger">
          {statCards.map((s,i) => (
            <div key={i} className="card rounded-2xl relative overflow-hidden card-hover">
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background:`linear-gradient(90deg,transparent,${s.accent},transparent)`, opacity:0.5 }} />
              <div className="text-2xl opacity-20 absolute top-4 right-4">{s.icon}</div>
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color:"var(--text-muted)" }}>{s.label}</p>
              <p className="font-display text-3xl font-bold text-white mb-0.5" style={{ color: s.accent }}>{s.val}</p>
              {s.sub && <p className="text-xs text-slate-600">{s.sub}</p>}
            </div>
          ))}
        </div>

        {/* Quick nav */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { href:"/admin/appointments", icon:"📋", label:"All Appointments", desc:`${appointments.length} total` },
            { href:"/admin/patients",     icon:"👥", label:"Patients",         desc:`${users.length} registered` },
            { href:"/admin/reviews",      icon:"⭐", label:"Reviews",          desc:`${pendingRevs} pending` },
          ].map(l => (
            <Link key={l.href} href={l.href}
              className="card rounded-2xl card-hover group relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background:"linear-gradient(90deg,transparent,var(--em-500),transparent)" }} />
              <div className="text-3xl mb-3">{l.icon}</div>
              <p className="font-semibold text-white">{l.label}</p>
              <p className="text-sm text-slate-500 mt-0.5">{l.desc}</p>
            </Link>
          ))}
        </div>

        {/* Recent appointments table */}
        <div className="card rounded-2xl overflow-hidden p-0">
          <div className="flex items-center justify-between p-6 border-b" style={{ borderColor:"var(--border)" }}>
            <h2 className="font-display font-bold text-lg text-white">Recent Appointments</h2>
            <Link href="/admin/appointments" className="text-xs font-semibold text-em-500 hover:text-em-400 transition-colors">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="pro-table">
              <thead>
                <tr>
                  {["Patient","Service","Doctor","Date & Time","Status","Action"].map(h => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {appointments.slice(0,8).map(a => (
                  <tr key={a.id}>
                    <td>
                      <p className="font-semibold text-white text-sm">{a.patientName}</p>
                      <p className="text-xs text-slate-600 truncate max-w-[140px]">{a.patientEmail}</p>
                    </td>
                    <td className="text-white/80">{a.service}</td>
                    <td>{a.doctor?.split(" ").slice(1).join(" ")}</td>
                    <td>
                      <p>{a.date}</p>
                      <p className="text-xs text-slate-600">{a.time}</p>
                    </td>
                    <td>
                      <span className={`badge ${STATUS_BADGE[a.status]||"badge-gray"}`}>{a.status}</span>
                    </td>
                    <td>
                      <select value={a.status} onChange={e=>handleStatus(a.id,e.target.value)}
                        className="text-xs py-1.5 px-2 rounded-lg cursor-pointer"
                        style={{ background:"var(--surface-2)", border:"1px solid var(--border)", color:"var(--text-secondary)" }}>
                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {appointments.length === 0 && (
              <p className="text-center text-slate-600 py-12">No appointments yet.</p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
