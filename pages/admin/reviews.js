import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import { useAuth } from "../../utils/AuthContext";
import { getAllReviews, approveReview, db } from "../../utils/firebase";
import { deleteDoc, doc } from "firebase/firestore";
import toast from "react-hot-toast";

export default function AdminReviews() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [reviews, setReviews] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [tab, setTab] = useState("pending");

  useEffect(() => {
    if (!loading) {
      if (!user) return router.push("/login");
      if (profile && profile.role !== "admin") return router.push("/dashboard");
    }
  }, [user, profile, loading]);

  async function load() {
    if (!user || profile?.role !== "admin") return;
    const data = await getAllReviews();
    setReviews(data); setFetching(false);
  }
  useEffect(() => { load(); }, [user, profile]);

  async function handleApprove(id) {
    await approveReview(id);
    toast.success("Review approved & published!");
    setReviews(prev => prev.map(r => r.id===id ? {...r,approved:true} : r));
  }

  async function handleDelete(id) {
    if (!confirm("Delete this review?")) return;
    await deleteDoc(doc(db, "reviews", id));
    toast.success("Deleted.");
    setReviews(prev => prev.filter(r=>r.id!==id));
  }

  const pending = reviews.filter(r=>!r.approved);
  const approved = reviews.filter(r=>r.approved);
  const displayed = tab==="pending" ? pending : approved;

  if (loading||fetching) return <Layout><div className="flex items-center justify-center py-40"><div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor:"var(--em-500)" }}/></div></Layout>;

  return (
    <Layout>
      <div className="animate-fade-up">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-em-500 mb-2">Admin</p>
          <h1 className="font-display text-3xl font-bold text-white">Manage Reviews</h1>
          <p className="text-slate-500 mt-1">{pending.length} pending · {approved.length} published</p>
        </div>

        <div className="flex gap-2 mb-6">
          {[
            { id:"pending", label:`Pending (${pending.length})` },
            { id:"approved", label:`Approved (${approved.length})` },
          ].map(t => (
            <button key={t.id} onClick={()=>setTab(t.id)}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
              style={{
                background: tab===t.id ? "var(--em-600)" : "var(--surface-2)",
                color: tab===t.id ? "#fff" : "var(--text-secondary)",
                border: `1px solid ${tab===t.id ? "var(--em-500)" : "var(--border)"}`,
              }}>
              {t.label}
            </button>
          ))}
        </div>

        {displayed.length === 0 ? (
          <div className="card rounded-2xl text-center py-16">
            <p className="text-4xl mb-4">{tab==="pending"?"🎉":"⭐"}</p>
            <p className="text-slate-500">
              {tab==="pending" ? "No reviews awaiting approval." : "No approved reviews yet."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {displayed.map(r => (
              <div key={r.id} className="card rounded-2xl">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {r.photoURL ? (
                      <img src={r.photoURL} alt="" className="w-10 h-10 rounded-xl object-cover" />
                    ) : (
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-void"
                        style={{ background:"linear-gradient(135deg,#10b981,#059669)" }}>
                        {r.name?.[0]||"?"}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-white">{r.name}</p>
                      <div className="flex gap-0.5 mt-0.5">
                        {Array.from({length:5}).map((_,i) => (
                          <span key={i} className={i<r.rating?"text-yellow-400":"text-slate-700"} style={{fontSize:"14px"}}>★</span>
                        ))}
                        <span className="text-xs text-slate-500 ml-1 self-center">{r.rating}/5</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {!r.approved && (
                      <button onClick={()=>handleApprove(r.id)} className="btn-primary text-xs py-1.5 px-3">✓ Approve</button>
                    )}
                    <button onClick={()=>handleDelete(r.id)}
                      className="text-xs px-3 py-1.5 rounded-lg transition-colors"
                      style={{ border:"1px solid rgba(239,68,68,0.3)", color:"#fca5a5" }}>
                      Delete
                    </button>
                  </div>
                </div>
                <p className="mt-4 text-slate-300 text-sm leading-relaxed">"{r.text}"</p>
                <p className="mt-3 text-xs text-slate-600">
                  Submitted {r.createdAt?.toDate?.()?.toLocaleDateString("en-IN",{dateStyle:"medium"})||"recently"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
