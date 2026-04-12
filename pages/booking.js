import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import { useAuth } from "../utils/AuthContext";
import { createAppointment } from "../utils/firebase";
import toast from "react-hot-toast";

const SERVICES = [
  { name:"Routine Checkup",  time:"30 min", price:500,  icon:"🔍" },
  { name:"Teeth Cleaning",   time:"45 min", price:800,  icon:"✨" },
  { name:"Cavity Filling",   time:"60 min", price:1500, icon:"🦷" },
  { name:"Root Canal",       time:"90 min", price:5000, icon:"⚕️" },
  { name:"Teeth Whitening",  time:"60 min", price:3000, icon:"☀️" },
  { name:"Braces Consult",   time:"45 min", price:700,  icon:"😁" },
  { name:"Tooth Extraction", time:"45 min", price:1200, icon:"🔧" },
  { name:"Dental X-Ray",     time:"20 min", price:400,  icon:"📸" },
];
const DOCTORS = ["Dr. Priya Sharma","Dr. Rahul Verma","Dr. Anjali Mehta"];
const TIMES = ["09:00 AM","10:00 AM","11:00 AM","12:00 PM","02:00 PM","03:00 PM","04:00 PM","05:00 PM"];
const tomorrow = () => { const d=new Date(); d.setDate(d.getDate()+1); return d.toISOString().split("T")[0]; };

export default function Booking() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", doctor:"", date:tomorrow(), time:"", notes:"" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { if (!loading && !user) router.push("/login"); }, [user,loading]);

  const sel = SERVICES.find(s => s.name === form.service);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.service||!form.doctor||!form.date||!form.time) return toast.error("Fill in all fields.");
    setSubmitting(true);
    try {
      await createAppointment({ uid:user.uid, patientName:user.displayName, patientEmail:user.email, ...form, price:sel?.price||0 });
      toast.success("Appointment booked! 🎉");
      router.push("/appointments");
    } catch { toast.error("Booking failed. Try again."); }
    finally { setSubmitting(false); }
  }

  if (loading) return <Layout><div className="flex items-center justify-center py-40"><div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor:"var(--em-500)" }}/></div></Layout>;

  return (
    <Layout>
      <div className="animate-fade-up max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-em-500 mb-2">New Appointment</p>
          <h1 className="font-display text-3xl font-bold text-white">Book a Visit</h1>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-0 mb-10">
          {["Service & Doctor","Date & Time","Confirm"].map((label, i) => {
            const s = i+1;
            const active = step === s;
            const done = step > s;
            return (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    done ? "text-void" : active ? "text-void" : "text-slate-600"
                  }`} style={{
                    background: done ? "var(--em-500)" : active ? "linear-gradient(135deg,#10b981,#059669)" : "var(--surface-3)",
                    boxShadow: active ? "0 0 16px rgba(16,185,129,0.4)" : "none"
                  }}>
                    {done ? "✓" : s}
                  </div>
                  <span className={`text-xs mt-1.5 font-medium hidden sm:block ${active?"text-em-400":done?"text-slate-500":"text-slate-700"}`}>
                    {label}
                  </span>
                </div>
                {s < 3 && (
                  <div className="flex-1 h-px mx-3 mb-5 transition-all duration-500"
                    style={{ background: done ? "var(--em-500)" : "var(--border)" }} />
                )}
              </div>
            );
          })}
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-up">
              <div>
                <h2 className="label mb-4">Choose a service</h2>
                <div className="grid grid-cols-2 gap-3">
                  {SERVICES.map(s => (
                    <button key={s.name} type="button" onClick={() => setForm({...form,service:s.name})}
                      className="p-4 rounded-2xl text-left transition-all duration-200 group relative overflow-hidden"
                      style={{
                        background: form.service===s.name ? "rgba(16,185,129,0.1)" : "var(--surface)",
                        border: `1px solid ${form.service===s.name ? "rgba(16,185,129,0.4)" : "var(--border)"}`,
                        boxShadow: form.service===s.name ? "0 0 24px rgba(16,185,129,0.1)" : "none"
                      }}>
                      {form.service===s.name && (
                        <div className="absolute top-0 left-0 right-0 h-px" style={{ background:"linear-gradient(90deg,transparent,#10b981,transparent)" }} />
                      )}
                      <div className="text-2xl mb-2">{s.icon}</div>
                      <p className="font-semibold text-white text-sm mb-1">{s.name}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-slate-500">{s.time}</p>
                        <p className="font-mono font-bold text-em-400 text-sm">₹{s.price.toLocaleString()}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="label mb-4">Select your doctor</h2>
                <div className="space-y-2">
                  {DOCTORS.map(d => (
                    <button key={d} type="button" onClick={() => setForm({...form,doctor:d})}
                      className="w-full p-4 rounded-2xl text-left flex items-center gap-4 transition-all duration-200"
                      style={{
                        background: form.doctor===d ? "rgba(16,185,129,0.08)" : "var(--surface)",
                        border: `1px solid ${form.doctor===d ? "rgba(16,185,129,0.35)" : "var(--border)"}`,
                      }}>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-void text-sm flex-shrink-0"
                        style={{ background:"linear-gradient(135deg,#10b981,#059669)" }}>
                        {d.split(" ")[1][0]}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-white text-sm">{d}</p>
                        <p className="text-xs text-slate-500">General Dentist · Available</p>
                      </div>
                      {form.doctor===d && (
                        <div className="w-5 h-5 rounded-full flex items-center justify-center text-void"
                          style={{ background:"var(--em-500)" }}>✓</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <button type="button" onClick={() => setStep(2)} disabled={!form.service||!form.doctor}
                className="btn-primary w-full py-3.5 text-sm">
                Continue to Schedule →
              </button>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-up">
              <div>
                <label className="label">Select Date</label>
                <input type="date" className="input" min={tomorrow()} value={form.date}
                  onChange={e => setForm({...form,date:e.target.value})} required />
              </div>
              <div>
                <label className="label">Available Time Slots</label>
                <div className="grid grid-cols-4 gap-2">
                  {TIMES.map(t => (
                    <button key={t} type="button" onClick={() => setForm({...form,time:t})}
                      className="py-3 rounded-xl text-xs font-semibold transition-all duration-200"
                      style={{
                        background: form.time===t ? "var(--em-600)" : "var(--surface-2)",
                        border: `1px solid ${form.time===t ? "var(--em-500)" : "var(--border)"}`,
                        color: form.time===t ? "#fff" : "var(--text-secondary)",
                        boxShadow: form.time===t ? "0 0 16px rgba(16,185,129,0.25)" : "none"
                      }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Notes (Optional)</label>
                <textarea className="input resize-none min-h-[100px]"
                  placeholder="Any symptoms or special requests…"
                  value={form.notes} onChange={e => setForm({...form,notes:e.target.value})} />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1 py-3.5">← Back</button>
                <button type="button" onClick={() => setStep(3)} disabled={!form.date||!form.time} className="btn-primary flex-1 py-3.5">
                  Review Booking →
                </button>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="animate-fade-up">
              <div className="card rounded-2xl mb-6" style={{ border:"1px solid rgba(16,185,129,0.2)", background:"var(--surface)" }}>
                <div className="absolute top-0 left-0 right-0 h-px rounded-t-2xl"
                  style={{ background:"linear-gradient(90deg,transparent,var(--em-500),transparent)" }} />
                <h2 className="font-display font-bold text-lg text-white mb-6">Confirm Appointment</h2>
                <div className="space-y-4">
                  {[
                    { label:"Patient",       val:user?.displayName },
                    { label:"Service",       val:form.service },
                    { label:"Doctor",        val:form.doctor },
                    { label:"Date",          val:new Date(form.date).toLocaleDateString("en-IN",{dateStyle:"long"}) },
                    { label:"Time",          val:form.time },
                    { label:"Estimated Cost",val:sel?`₹${sel.price.toLocaleString()}`:"—" },
                  ].map(row => (
                    <div key={row.label} className="flex items-center justify-between py-3 border-b last:border-0"
                      style={{ borderColor:"var(--border)" }}>
                      <span className="text-sm text-slate-500">{row.label}</span>
                      <span className="text-sm font-semibold text-white">{row.val}</span>
                    </div>
                  ))}
                  {form.notes && (
                    <div className="p-3 rounded-xl mt-2" style={{ background:"var(--surface-2)", border:"1px solid var(--border)" }}>
                      <p className="text-xs text-slate-500 mb-1">Notes</p>
                      <p className="text-sm text-slate-300">{form.notes}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(2)} className="btn-outline flex-1 py-3.5">← Back</button>
                <button type="submit" disabled={submitting} className="btn-primary flex-1 py-3.5">
                  {submitting
                    ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"/> Booking…</>
                    : "✓ Confirm Booking"}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </Layout>
  );
}
