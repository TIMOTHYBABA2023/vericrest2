import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, FileText, Settings, AlertTriangle, ShieldCheck, LogOut, X, BadgeCheck } from "lucide-react";
import Logo from "../components/Logo";

type Entry = { id: number; name: string; role: string; nin: boolean; time: string; direction: "Entered" | "Exited" };

const SEED: Entry[] = [
  { id: 1, name: "Istifanus G.", role: "Driver", nin: true, time: "08:00 AM", direction: "Entered" },
  { id: 2, name: "Kaltume Y.",  role: "Chef",   nin: true, time: "09:15 AM", direction: "Entered" },
  { id: 3, name: "Amina S.",    role: "Nanny",  nin: true, time: "09:42 AM", direction: "Entered" },
  { id: 4, name: "Joseph T.",   role: "Gardener", nin: true, time: "10:05 AM", direction: "Entered" },
];

export default function Dashboard() {
  const loc = useLocation();
  const [entries, setEntries] = useState<Entry[]>(SEED);
  const [showIncident, setShowIncident] = useState(false);
  const [incidentSent, setIncidentSent] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setEntries((cur) => {
        const next: Entry = {
          id: Date.now(),
          name: ["Istifanus G.", "Kaltume Y.", "Amina S."][Math.floor(Math.random() * 3)],
          role: ["Driver", "Chef", "Nanny"][Math.floor(Math.random() * 3)],
          nin: true,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          direction: Math.random() > 0.5 ? "Exited" : "Entered",
        };
        return [next, ...cur].slice(0, 12);
      });
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const navItems = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Overview", active: true },
    { to: "/marketplace", icon: Users, label: "Workers" },
    { to: "/dashboard", icon: FileText, label: "Audit Logs" },
    { to: "/dashboard", icon: Settings, label: "Settings" },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-64 bg-navy text-white flex-col hidden md:flex">
        <div className="px-5 py-5 border-b border-white/10"><Logo light /></div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((n, i) => (
            <Link key={i} to={n.to} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${n.active ? "bg-white/10 text-gold" : "text-white/70 hover:bg-white/5 hover:text-white"}`}>
              <n.icon className="h-4 w-4" /> {n.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <div className="px-3 py-3 rounded-lg bg-white/5">
            <div className="text-xs text-white/60">Estate Chairman</div>
            <div className="font-semibold text-sm">Mr. Bature</div>
            <div className="text-[11px] text-gold mt-0.5">Rayfield Estate · Jos</div>
          </div>
          <Link to="/" className="mt-3 flex items-center gap-2 px-3 py-2 text-xs text-white/60 hover:text-gold"><LogOut className="h-3.5 w-3.5" /> Sign out</Link>
        </div>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">{loc.pathname}</div>
            <h1 className="text-xl font-bold text-navy">Estate Security Grid</h1>
          </div>
          <button onClick={() => setShowIncident(true)} className="btn-gold inline-flex items-center gap-2 text-sm">
            <AlertTriangle className="h-4 w-4" /> Report Incident
          </button>
        </header>

        <section className="p-6 grid sm:grid-cols-3 gap-4">
          {[
            { label: "On-Premise Now", value: entries.filter(e => e.direction === "Entered").length, hint: "verified workers" },
            { label: "Today's Verifications", value: entries.length, hint: "biometric matches" },
            { label: "Open Incidents", value: incidentSent ? 1 : 0, hint: "awaiting review" },
          ].map((s) => (
            <div key={s.label} className="card p-5">
              <div className="text-xs uppercase tracking-wider text-slate-400">{s.label}</div>
              <div className="text-3xl font-extrabold text-navy mt-1">{s.value}</div>
              <div className="text-xs text-slate-500 mt-1">{s.hint}</div>
            </div>
          ))}
        </section>

        <section className="px-6 pb-10">
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-bold text-navy flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold" /> Live Entry Log</h2>
              <span className="text-xs text-emerald-600 inline-flex items-center gap-1.5"><span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" /> Live</span>
            </div>
            <ul className="divide-y divide-slate-100">
              {entries.map((e) => (
                <li key={e.id} className="px-5 py-3 flex items-center justify-between bg-emerald-50/50 animate-fade-in">
                  <div className="flex items-center gap-3">
                    <div className="gold-shield h-8 w-8"><BadgeCheck className="h-4 w-4" /></div>
                    <div>
                      <div className="text-sm font-semibold text-navy">{e.name} <span className="text-slate-400 font-normal">({e.role})</span></div>
                      <div className="text-xs text-emerald-700">Verified (NIN) · {e.direction} {e.time}</div>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold">CLEARED</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {showIncident && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-scale-in">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-navy">Report Incident</h3>
                <p className="text-xs text-slate-500">Filed against estate audit trail</p>
              </div>
              <button onClick={() => { setShowIncident(false); setIncidentSent(false); }} className="text-slate-400 hover:text-navy"><X /></button>
            </div>
            {!incidentSent ? (
              <form onSubmit={(e) => { e.preventDefault(); setIncidentSent(true); }} className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-navy">Worker</label>
                  <select className="w-full mt-1 border border-slate-200 rounded-lg px-3 py-2 text-sm">
                    <option>Istifanus G. (Driver)</option><option>Kaltume Y. (Chef)</option><option>Amina S. (Nanny)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy">Type</label>
                  <select className="w-full mt-1 border border-slate-200 rounded-lg px-3 py-2 text-sm">
                    <option>Property Damage</option><option>Behavior Concern</option><option>Late Arrival</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy">Description</label>
                  <textarea rows={3} className="w-full mt-1 border border-slate-200 rounded-lg px-3 py-2 text-sm" placeholder="Describe the incident..." />
                </div>
                <button className="btn-gold w-full">Submit to Audit Trail</button>
              </form>
            ) : (
              <div className="text-center py-6 animate-scale-in">
                <div className="gold-shield h-16 w-16 mx-auto mb-3"><BadgeCheck className="h-8 w-8" /></div>
                <div className="font-bold text-navy">Incident Logged</div>
                <p className="text-sm text-slate-500 mt-1">Immutably recorded · Ref #INC-{Math.floor(Math.random() * 9000) + 1000}</p>
                <button onClick={() => { setShowIncident(false); setIncidentSent(false); }} className="btn-navy mt-4 text-sm">Close</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
