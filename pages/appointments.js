import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Layout from "../components/Layout";
import { useAuth } from "../utils/AuthContext";
import { getUserAppointments, deleteAppointment } from "../utils/firebase";
import toast from "react-hot-toast";

const STATUS_BADGE = { pending:"badge-gold", confirmed:"badge-em", completed:"badge-blue", cancelled:"badge-red" };

export default function Appointments() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [appointments, setAppointments] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => { if (!loading && !user) router.push("/login"); }, [user,loading]);

  async function load() {
    if (!user) return;
    const data = await getUserAppointments(user.uid);
    setAppointments(data);
    setFetching(false);
  }
  useEffect(() => { load(); }, [user]);

  async function handleCancel(id) {
    if (!confirm("Cancel this appointment?")) return;
    await deleteAppointment(id);
    toast.success("Appointment cancelled.");
    load();
  }

  const filters = ["all","pending","confirmed","completed","cancelled"];
  const filtered = filter==="all" ? appointments : appointments.filter(a=>a.status===filter);

  if (loading||fetching) return <Layout><div className="flex items-center justify-center py-40"><div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor:"var(--em-500)" }}/></div></Layout>;

  return (
    <Layout>
      <div className="animate-fade-up">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-em-500 mb-1">My History</p>
            <h1 className="font-display text-3xl font-bold text-white">Appointments</h1>
          </div>
          <Link href="/booking" className="btn-primary">+ New</Link>
        </div>

        {/* Filter pills */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className="px-4 py-1.5 rounded-full text-sm font-semibold capitalize transition-all duration-150"
              style={{
                background: filter===f ? "var(--em-600)" : "var(--surface-2)",
                color: filter===f ? "#fff" : "var(--text-secondary)",
                border: `1px solid ${filter===f ? "var(--em-500)" : "var(--border)"}`,
                boxShadow: filter===f ? "0 0 16px rgba(16,185,129,0.2)" : "none"
              }}>
              {f} {f!=="all" && appointments.filter(a=>a.status===f).length > 0 && (
                <span className="ml-1 opacity-70">{appointments.filter(a=>a.status===f).length}</span>
              )}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="card rounded-2xl text-center py-20">
            <div className="text-5xl mb-5 animate-float">📅</div>
            <p className="font-display text-xl font-bold text-white mb-2">Nothing here</p>
            <p className="text-slate-400 text-sm mb-8">
              {filter==="all" ? "You haven't booked any appointments yet." : `No ${filter} appointments found.`}
            </p>
            <Link href="/booking" className="btn-primary">Book Your First Visit</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((a, i) => (
              <div key={a.id} className="card rounded-2xl card-hover animate-fade-up"
                style={{ animationDelay:`${i*50}ms` }}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background:"var(--surface-2)" }}>🦷</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <p className="font-semibold text-white">{a.service}</p>
                      <span className={`badge ${STATUS_BADGE[a.status]||"badge-gray"}`}>{a.status}</span>
                    </div>
                    <p className="text-sm text-slate-500">{a.doctor}</p>
                    <p className="text-sm text-slate-600 mt-0.5">
                      {new Date(a.date).toLocaleDateString("en-IN",{dateStyle:"long"})} · {a.time}
                    </p>
                    {a.notes && <p className="text-xs text-slate-600 mt-1.5 italic">"{a.notes}"</p>}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {a.price > 0 && <p className="font-mono font-bold text-em-400">₹{a.price.toLocaleString()}</p>}
                    <div className="flex gap-2">
                      {a.status==="confirmed" && (
                        <Link href="/checkout" className="btn-primary text-xs py-1.5 px-3">Pay</Link>
                      )}
                      {["pending","confirmed"].includes(a.status) && (
                        <button onClick={()=>handleCancel(a.id)}
                          className="text-xs px-3 py-1.5 rounded-lg transition-colors"
                          style={{ border:"1px solid rgba(239,68,68,0.3)", color:"#fca5a5" }}>
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
