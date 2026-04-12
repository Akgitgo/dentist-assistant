import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import { useAuth } from "../../utils/AuthContext";
import { getAllUsers, updateUserProfile } from "../../utils/firebase";
import toast from "react-hot-toast";

export default function AdminPatients() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!loading) {
      if (!user) return router.push("/login");
      if (profile && profile.role !== "admin") return router.push("/dashboard");
    }
  }, [user, profile, loading]);

  async function load() {
    if (!user || profile?.role !== "admin") return;
    const data = await getAllUsers();
    setUsers(data); setFetching(false);
  }
  useEffect(() => { load(); }, [user, profile]);

  async function toggleRole(u) {
    if (u.uid === user.uid) return toast.error("Can't change your own role.");
    const newRole = u.role === "admin" ? "patient" : "admin";
    await updateUserProfile(u.id, { role: newRole });
    toast.success(`${u.displayName} is now ${newRole}.`);
    load();
  }

  const filtered = users.filter(u =>
    !search || [u.displayName, u.email].some(v => v?.toLowerCase().includes(search.toLowerCase()))
  );

  if (loading||fetching) return <Layout><div className="flex items-center justify-center py-40"><div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor:"var(--em-500)" }}/></div></Layout>;

  return (
    <Layout wide>
      <div className="animate-fade-up">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-em-500 mb-2">Admin</p>
          <h1 className="font-display text-3xl font-bold text-white">Patients & Users</h1>
          <p className="text-slate-500 mt-1">{users.length} registered · Promote trusted users to Admin</p>
        </div>

        <input className="input max-w-sm mb-6" placeholder="Search by name or email…"
          value={search} onChange={e=>setSearch(e.target.value)} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(u => (
            <div key={u.id} className="card rounded-2xl card-hover flex flex-col gap-4">
              <div className="flex items-center gap-3">
                {u.photoURL ? (
                  <img src={u.photoURL} alt="" className="w-11 h-11 rounded-xl object-cover"
                    style={{ boxShadow:"0 0 0 2px rgba(16,185,129,0.3)" }} />
                ) : (
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-void"
                    style={{ background:"linear-gradient(135deg,#10b981,#059669)" }}>
                    {u.displayName?.[0]||"?"}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white truncate text-sm">{u.displayName||"Unknown"}</p>
                  <p className="text-xs text-slate-500 truncate">{u.email}</p>
                </div>
                <span className={`badge flex-shrink-0 ${u.role==="admin" ? "badge-gold" : "badge-gray"}`}>
                  {u.role||"patient"}
                </span>
              </div>

              {(u.phone || u.dob || u.address) && (
                <div className="text-xs text-slate-500 space-y-1 py-3 border-t border-b" style={{ borderColor:"var(--border)" }}>
                  {u.phone && <p>📞 {u.phone}</p>}
                  {u.dob && <p>🎂 DOB: {u.dob}</p>}
                  {u.address && <p className="truncate">📍 {u.address}</p>}
                </div>
              )}

              {u.medicalNotes && (
                <div className="p-3 rounded-xl" style={{ background:"rgba(245,158,11,0.08)", border:"1px solid rgba(245,158,11,0.15)" }}>
                  <p className="text-xs font-bold text-yellow-500 mb-1">Medical Notes</p>
                  <p className="text-xs text-yellow-400/80 line-clamp-2">{u.medicalNotes}</p>
                </div>
              )}

              <button onClick={() => toggleRole(u)} disabled={u.uid===user.uid}
                className="w-full py-2 rounded-xl text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  border: `1px solid ${u.role==="admin" ? "rgba(239,68,68,0.3)" : "rgba(16,185,129,0.3)"}`,
                  color: u.uid===user.uid ? "var(--text-muted)" : u.role==="admin" ? "#fca5a5" : "var(--em-400)",
                  background: "transparent"
                }}>
                {u.uid===user.uid ? "You" : u.role==="admin" ? "Revoke Admin" : "Promote to Admin"}
              </button>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="card rounded-2xl text-center py-16">
            <p className="text-3xl mb-4">👥</p>
            <p className="text-slate-500">No users found.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
