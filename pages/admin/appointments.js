import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import { useAuth } from "../../utils/AuthContext";
import { getAllAppointments, updateAppointment, deleteAppointment } from "../../utils/firebase";
import toast from "react-hot-toast";

const STATUS_BADGE = { pending:"badge-gold", confirmed:"badge-em", completed:"badge-blue", cancelled:"badge-red" };
const STATUSES = ["pending","confirmed","completed","cancelled"];

export default function AdminAppointments() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [appointments, setAppointments] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!loading) {
      if (!user) return router.push("/login");
      if (profile && profile.role !== "admin") return router.push("/dashboard");
    }
  }, [user, profile, loading]);

  async function load() {
    if (!user || profile?.role !== "admin") return;
    const data = await getAllAppointments();
    setAppointments(data); setFetching(false);
  }
  useEffect(() => { load(); }, [user, profile]);

  async function handleStatus(id, status) {
    await updateAppointment(id, { status });
    toast.success(`Updated to "${status}"`);
    setAppointments(prev => prev.map(a => a.id===id ? {...a,status} : a));
  }

  async function handleDelete(id) {
    if (!confirm("Delete permanently?")) return;
    await deleteAppointment(id);
    toast.success("Deleted.");
    setAppointments(prev => prev.filter(a=>a.id!==id));
  }

  const filtered = appointments
    .filter(a => filter==="all" || a.status===filter)
    .filter(a => !search || [a.patientName,a.service,a.doctor].some(v=>v?.toLowerCase().includes(search.toLowerCase())));

  if (loading||fetching) return <Layout><div className="flex items-center justify-center py-40"><div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor:"var(--em-500)" }}/></div></Layout>;

  return (
    <Layout wide>
      <div className="animate-fade-up">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-em-500 mb-2">Admin</p>
          <h1 className="font-display text-3xl font-bold text-white">All Appointments</h1>
          <p className="text-slate-500 mt-1">{appointments.length} total across all patients</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input className="input max-w-xs" placeholder="Search patient, service, doctor…"
            value={search} onChange={e=>setSearch(e.target.value)} />
          <div className="flex gap-2 flex-wrap">
            {["all",...STATUSES].map(f => (
              <button key={f} onClick={()=>setFilter(f)}
                className="px-4 py-2 rounded-full text-sm font-semibold capitalize transition-all"
                style={{
                  background: filter===f ? "var(--em-600)" : "var(--surface-2)",
                  color: filter===f ? "#fff" : "var(--text-secondary)",
                  border: `1px solid ${filter===f ? "var(--em-500)" : "var(--border)"}`,
                }}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="card rounded-2xl overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="pro-table">
              <thead>
                <tr>
                  {["Patient","Service","Doctor","Date & Time","Price","Status","Actions"].map(h=><th key={h}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {filtered.map(a => (
                  <tr key={a.id}>
                    <td>
                      <p className="font-semibold text-white text-sm">{a.patientName}</p>
                      <p className="text-xs text-slate-600 truncate max-w-[150px]">{a.patientEmail}</p>
                    </td>
                    <td className="text-white/80 whitespace-nowrap">{a.service}</td>
                    <td className="whitespace-nowrap">{a.doctor?.split(" ").slice(1).join(" ")}</td>
                    <td className="whitespace-nowrap">
                      <p className="text-white/80">{a.date}</p>
                      <p className="text-xs text-slate-600">{a.time}</p>
                    </td>
                    <td className="font-mono whitespace-nowrap" style={{ color:"var(--em-400)" }}>
                      {a.price ? `₹${a.price.toLocaleString()}` : "—"}
                    </td>
                    <td>
                      <select value={a.status} onChange={e=>handleStatus(a.id,e.target.value)}
                        className="text-xs py-1.5 px-2 rounded-lg cursor-pointer"
                        style={{ background:"var(--surface-2)", border:"1px solid var(--border)", color:"var(--text-secondary)" }}>
                        {STATUSES.map(s=><option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td>
                      <button onClick={()=>handleDelete(a.id)} className="text-xs text-red-500 hover:text-red-400 transition-colors">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <p className="text-center text-slate-600 py-12">No appointments found.</p>}
          </div>
        </div>
      </div>
    </Layout>
  );
}
