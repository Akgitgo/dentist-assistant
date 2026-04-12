import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import { useAuth } from "../utils/AuthContext";
import { updateUserProfile, submitReview } from "../utils/firebase";
import toast from "react-hot-toast";

export default function Profile() {
  const { user, profile, loading, refreshProfile } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ phone:"", dob:"", address:"", medicalNotes:"" });
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState("info");
  const [review, setReview] = useState({ rating:5, text:"" });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => { if (!loading && !user) router.push("/login"); }, [user,loading]);
  useEffect(() => {
    if (profile) setForm({ phone:profile.phone||"", dob:profile.dob||"", address:profile.address||"", medicalNotes:profile.medicalNotes||"" });
  }, [profile]);

  async function handleSave(e) {
    e.preventDefault(); setSaving(true);
    try { await updateUserProfile(user.uid, form); await refreshProfile(); toast.success("Profile updated!"); }
    catch { toast.error("Update failed."); }
    finally { setSaving(false); }
  }

  async function handleReview(e) {
    e.preventDefault();
    if (!review.text.trim()) return toast.error("Write your review first.");
    setSubmittingReview(true);
    try {
      await submitReview({ uid:user.uid, name:user.displayName, photoURL:user.photoURL, rating:review.rating, text:review.text });
      toast.success("Review submitted — pending approval!");
      setReview({ rating:5, text:"" });
    } catch { toast.error("Submission failed."); }
    finally { setSubmittingReview(false); }
  }

  if (loading) return <Layout><div className="flex items-center justify-center py-40"><div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor:"var(--em-500)" }}/></div></Layout>;

  const tabs = [
    { id:"info", label:"Personal Info" },
    { id:"medical", label:"Medical Notes" },
    { id:"review", label:"Leave Review" },
  ];

  return (
    <Layout>
      <div className="animate-fade-up max-w-2xl mx-auto">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-em-500 mb-2">My Account</p>
          <h1 className="font-display text-3xl font-bold text-white">Profile</h1>
        </div>

        {/* User card */}
        <div className="card rounded-2xl mb-6 flex items-center gap-5 relative overflow-hidden"
          style={{ border:"1px solid var(--border-bright)", background:"var(--surface)" }}>
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background:"linear-gradient(90deg,transparent,var(--em-500),transparent)", opacity:0.4 }} />
          {user?.photoURL ? (
            <img src={user.photoURL} alt="" className="w-16 h-16 rounded-2xl object-cover flex-shrink-0"
              style={{ boxShadow:"0 0 0 2px var(--em-600)" }} />
          ) : (
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-void flex-shrink-0"
              style={{ background:"linear-gradient(135deg,#10b981,#059669)" }}>
              {user?.displayName?.[0]}
            </div>
          )}
          <div>
            <p className="font-display font-bold text-xl text-white">{user?.displayName}</p>
            <p className="text-slate-500 text-sm">{user?.email}</p>
            <span className={`badge mt-2 ${profile?.role==="admin" ? "badge-gold" : "badge-em"}`}>
              {profile?.role || "patient"}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 p-1 rounded-xl" style={{ background:"var(--surface-2)", border:"1px solid var(--border)" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all duration-200"
              style={{
                background: tab===t.id ? "var(--surface-3)" : "transparent",
                color: tab===t.id ? "var(--text-primary)" : "var(--text-muted)",
                border: tab===t.id ? "1px solid var(--border-bright)" : "1px solid transparent"
              }}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "info" && (
          <form onSubmit={handleSave} className="card rounded-2xl animate-fade-up space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Full Name</label>
                <input className="input opacity-60 cursor-not-allowed" value={user?.displayName||""} disabled />
                <p className="text-xs text-slate-600 mt-1">Synced from Google</p>
              </div>
              <div>
                <label className="label">Email</label>
                <input className="input opacity-60 cursor-not-allowed" value={user?.email||""} disabled />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Phone</label>
                <input className="input" type="tel" placeholder="+91 98765 43210"
                  value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
              </div>
              <div>
                <label className="label">Date of Birth</label>
                <input className="input" type="date" value={form.dob} onChange={e=>setForm({...form,dob:e.target.value})} />
              </div>
            </div>
            <div>
              <label className="label">Address</label>
              <textarea className="input resize-none" rows={3} placeholder="Your address…"
                value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
            </div>
            <button type="submit" disabled={saving} className="btn-primary w-full py-3">
              {saving ? "Saving…" : "Save Changes"}
            </button>
          </form>
        )}

        {tab === "medical" && (
          <form onSubmit={handleSave} className="card rounded-2xl animate-fade-up space-y-5">
            <div className="p-4 rounded-xl" style={{ background:"rgba(245,158,11,0.08)", border:"1px solid rgba(245,158,11,0.2)" }}>
              <p className="text-sm text-yellow-400">
                ⚠️ Only visible to you and our dental team. Be thorough — it helps us care for you better.
              </p>
            </div>
            <div>
              <label className="label">Medical Notes & Allergies</label>
              <textarea className="input resize-none min-h-[160px]"
                placeholder="List allergies, medications, medical conditions, past procedures…"
                value={form.medicalNotes} onChange={e=>setForm({...form,medicalNotes:e.target.value})} />
            </div>
            <button type="submit" disabled={saving} className="btn-primary w-full py-3">
              {saving ? "Saving…" : "Save Medical Notes"}
            </button>
          </form>
        )}

        {tab === "review" && (
          <form onSubmit={handleReview} className="card rounded-2xl animate-fade-up space-y-5">
            <p className="text-slate-400 text-sm">Help others find great dental care by sharing your experience.</p>
            <div>
              <label className="label">Your Rating</label>
              <div className="flex gap-3 items-center">
                {[1,2,3,4,5].map(r => (
                  <button key={r} type="button" onClick={() => setReview({...review,rating:r})}
                    className="text-4xl transition-all hover:scale-125">
                    {r<=review.rating ? "⭐" : "☆"}
                  </button>
                ))}
                <span className="text-sm text-slate-500 ml-1 font-mono">{review.rating}/5</span>
              </div>
            </div>
            <div>
              <label className="label">Your Review</label>
              <textarea className="input resize-none min-h-[120px]"
                placeholder="Share your experience…"
                value={review.text} onChange={e=>setReview({...review,text:e.target.value})} required />
            </div>
            <button type="submit" disabled={submittingReview} className="btn-primary w-full py-3">
              {submittingReview ? "Submitting…" : "Submit Review"}
            </button>
          </form>
        )}
      </div>
    </Layout>
  );
}
