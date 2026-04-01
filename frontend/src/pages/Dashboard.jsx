import React, { useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";
import { clearToken, getUser } from "../lib/auth";
import Button from "../components/Button";
import Input from "../components/Input";
import Select from "../components/Select";
import Toast from "../components/Toast";
import { LogOut, CalendarPlus, Sparkles, ShieldCheck, Video, XCircle, CheckCircle2 } from "lucide-react";

const DEPTS = ["General","Dermatology","ENT","Cardiology","Orthopedics","Pediatrics"];

function Modal({ open, title, children, onClose }){
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-full max-w-3xl rounded-panel glass overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="text-lg font-semibold">{title}</div>
          <button onClick={onClose} className="text-slate-300 hover:text-white">✕</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

export default function Dashboard(){
  const user = getUser();
  const isDoctor = user?.role === "doctor" || user?.role === "admin";

  const [toast, setToast] = useState(null);
  const notify = (title, message="") => { setToast({ title, message }); setTimeout(()=>setToast(null), 3400); };

  const [appointments, setAppointments] = useState([]);
  const [openBook, setOpenBook] = useState(false);

  // booking form
  const [dept, setDept] = useState("General");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("10:00 AM");
  const [symptoms, setSymptoms] = useState("fever and headache");
  const [advice, setAdvice] = useState("");

  const fetchAll = async () => {
    try{
      const res = await api.get("/appointments");
      setAppointments(res.data);
    }catch(err){
      notify("Error", err?.response?.data?.message || err.message);
    }
  };

  useEffect(()=>{ fetchAll(); }, []);

  const logout = async () => {
    try{ await api.post("/auth/logout", {}); }catch{}
    clearToken();
    window.location.href = "/login";
  };

  const book = async (e) => {
    e.preventDefault();
    try{
      setAdvice("Generating advice...");
      const res = await api.post("/appointments", { department: dept, date, slot, symptoms });
      notify("Appointment Requested", "AI guidance generated ✅");
      setAdvice(res.data.aiAdvice || "");
      setOpenBook(false);
      fetchAll();
    }catch(err){
      notify("Error", err?.response?.data?.message || err.message);
      setAdvice("");
    }
  };

  const approve = async (id) => {
    try{
      await api.patch(`/appointments/${id}/approve`, {});
      notify("Approved","Appointment approved");
      fetchAll();
    }catch(err){ notify("Error", err?.response?.data?.message || err.message); }
  };
  const cancel = async (id) => {
    try{
      await api.patch(`/appointments/${id}/cancel`, {});
      notify("Cancelled","Appointment cancelled");
      fetchAll();
    }catch(err){ notify("Error", err?.response?.data?.message || err.message); }
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="rounded-panel glass p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 flex-col md:flex-row">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-sm text-slate-200">
                <ShieldCheck size={16} />
                HealthCare Appointment System
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold mt-3 tracking-tight">Appointments Dashboard</h1>
              <p className="text-slate-300 mt-2">
                Logged in as <span className="font-semibold">{user?.name}</span> ({user?.role})
              </p>
            </div>

            <div className="flex gap-2 flex-wrap">
              {!isDoctor ? <Button onClick={()=>setOpenBook(true)}><CalendarPlus size={18}/> Book Appointment</Button> : null}
              <Button variant="secondary" onClick={logout}><LogOut size={18}/> Logout</Button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-panel glass p-6">
            <div className="flex items-end justify-between gap-3 flex-wrap">
              <h2 className="text-xl font-extrabold">{isDoctor ? "All Appointment Requests" : "My Appointments"}</h2>
              <div className="text-sm text-slate-400">Status updates managed by Doctor/Admin</div>
            </div>

            <div className="mt-4 grid gap-3">
              {appointments.length===0 ? <div className="text-slate-400">No appointments yet.</div> : null}
              {appointments.map(a => (
                <div key={a._id} className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                  <div className="flex items-start justify-between gap-3 flex-col md:flex-row">
                    <div>
                      <div className="text-xs text-slate-400">{a.department}</div>
                      <div className="font-extrabold text-lg mt-1">{a.date} • {a.slot}</div>
                      <div className="text-xs text-slate-400 mt-1">Patient: {a.patient?.name} ({a.patient?.email})</div>
                      <div className="text-sm text-slate-300 mt-2"><b>Symptoms:</b> {a.symptoms}</div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={"px-2 py-1 rounded-full text-xs border "+(
                        a.status==="pending" ? "bg-amber-500/15 border-amber-500/30 text-amber-200" :
                        a.status==="approved" ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-200" :
                        "bg-rose-500/15 border-rose-500/30 text-rose-200"
                      )}>{a.status}</span>

                      {isDoctor ? (
                        <div className="flex gap-2">
                          <Button variant="secondary" onClick={()=>approve(a._id)} disabled={a.status!=="pending"}><CheckCircle2 size={18}/> Approve</Button>
                          <Button variant="danger" onClick={()=>cancel(a._id)} disabled={a.status==="cancelled"}><XCircle size={18}/> Cancel</Button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2 text-xs text-slate-400">
                          <Video size={16}/> Teleconsultation placeholder
                        </div>
                      )}
                    </div>
                  </div>

                  {a.aiAdvice ? (
                    <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm text-slate-200 whitespace-pre-wrap">
                      <b>🤖 AI Guidance:</b> {a.aiAdvice}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-panel glass p-6">
            <div className="text-lg font-extrabold inline-flex items-center gap-2"><Sparkles size={18}/> AI Health Assistant</div>
            <p className="text-sm text-slate-300 mt-3">
              The AI is called when a new appointment is requested to provide safe, basic guidance.
            </p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm whitespace-pre-wrap min-h-[220px]">
              {advice || "Book an appointment to receive AI symptom guidance here."}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-panel glass p-6">
          <div className="text-lg font-extrabold">Teleconsultation (Optional)</div>
          <p className="text-sm text-slate-300 mt-2">
            This mini project includes a placeholder section for future video integration (WebRTC / Jitsi / Daily).
          </p>
        </div>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
