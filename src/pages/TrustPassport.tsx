import { useParams, Link, useNavigate } from "react-router-dom";
import { ShieldCheck, BadgeCheck, Heart, Star, Share2, ChevronLeft, Camera, Languages, MapPin, Wallet } from "lucide-react";
import { WORKERS } from "../lib/data";
import Logo from "../components/Logo";
import MobileNav from "../components/MobileNav";
import { useState } from "react";

export default function TrustPassport() {
  const { id } = useParams();
  const nav = useNavigate();
  const w = WORKERS.find((x) => x.id === id) || WORKERS[0];
  const [toast, setToast] = useState<string | null>(null);

  const share = async () => {
    const url = `${location.origin}/passport/${w.id}`;
    try { await navigator.clipboard.writeText(url); } catch {}
    setToast("Gold profile link copied to clipboard");
    setTimeout(() => setToast(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-10">
      <header className="bg-navy text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => nav(-1)} className="text-white/80 hover:text-gold"><ChevronLeft /></button>
            <Logo light />
          </div>
          <Link to="/liveness" className="text-xs text-gold/90 hover:text-gold inline-flex items-center gap-1"><Camera className="h-3.5 w-3.5" /> Liveness Check</Link>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-8 pt-2 text-center">
          <div className="mx-auto gold-shield h-20 w-20 mb-3 animate-pulse-gold">
            <ShieldCheck className="h-10 w-10" strokeWidth={2.5} />
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-gold/90 mb-1">VeriCrest Trust Passport</div>
          <h1 className="text-3xl font-bold">{w.name}</h1>
          <p className="text-white/70 text-sm">{w.role} · {w.area}</p>
        </div>
      </header>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="card p-5 flex flex-col sm:flex-row gap-5 animate-scale-in">
          <img src={w.photo} alt={w.name} className="h-28 w-28 rounded-2xl object-cover mx-auto sm:mx-0" />
          <div className="flex-1">
            <div className="flex items-center gap-2 text-gold font-bold">
              <Star className="h-5 w-5 fill-gold" /> {w.rating.toFixed(1)} <span className="text-slate-400 text-sm font-normal">· {w.reviews.length} verified reviews</span>
            </div>
            <p className="text-slate-600 text-sm mt-1">{w.bio}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
              <span className="px-2 py-0.5 bg-navy/5 text-navy rounded-full inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {w.area}</span>
              <span className="px-2 py-0.5 bg-navy/5 text-navy rounded-full inline-flex items-center gap-1"><Languages className="h-3 w-3" /> {w.languages.join(" · ")}</span>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mt-4">
          <div className="card p-4">
            <div className="flex items-center gap-2 text-navy"><BadgeCheck className="h-5 w-5 text-gold" /><span className="font-semibold text-sm">Biometric NIN Match</span></div>
            <div className="mt-2 text-2xl font-extrabold text-navy">98%</div>
            <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-gold to-gold-light" style={{ width: "98%" }} /></div>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-2 text-navy"><Heart className="h-5 w-5 text-gold" /><span className="font-semibold text-sm">Health Status</span></div>
            <div className="mt-2 inline-flex items-center gap-2 px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> {w.healthCleared ? "Cleared" : "Pending"}
            </div>
            <div className="text-xs text-slate-500 mt-2">Last screen: this month</div>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-2 text-navy"><ShieldCheck className="h-5 w-5 text-gold" /><span className="font-semibold text-sm">Reputation Ledger</span></div>
            <div className="mt-2 text-2xl font-extrabold text-navy">{w.reputation}<span className="text-base text-slate-400">/1000</span></div>
            <div className="text-xs text-slate-500 mt-2">Immutable & on-chain backed</div>
          </div>
        </div>

        <div className="card mt-4 p-5">
          <h2 className="font-bold text-navy mb-3 flex items-center gap-2"><Star className="h-4 w-4 text-gold fill-gold" /> Immutable 5-Star Reputation Ledger</h2>
          <ul className="divide-y divide-slate-100 max-h-80 overflow-auto pr-1">
            {w.reviews.map((r, i) => (
              <li key={i} className="py-3 animate-fade-in">
                <div className="flex items-center justify-between">
                  <div className="font-semibold text-navy text-sm">{r.madam}</div>
                  <div className="flex items-center gap-0.5 text-gold">
                    {Array.from({ length: r.stars }).map((_, j) => <Star key={j} className="h-3.5 w-3.5 fill-gold" />)}
                  </div>
                </div>
                <p className="text-sm text-slate-600 mt-0.5">"{r.text}"</p>
                <div className="text-[11px] text-slate-400 mt-1">{r.date}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <button onClick={share} className="btn-gold flex-1 inline-flex items-center justify-center gap-2">
            <Share2 className="h-4 w-4" /> Share My Gold Profile Link
          </button>
          <Link to="/escrow" className="btn-navy flex-1 inline-flex items-center justify-center gap-2">
            <Wallet className="h-4 w-4" /> Hire & Fund Escrow
          </Link>
        </div>
      </section>

      {toast && (
        <div className="fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 bg-navy text-white px-4 py-2.5 rounded-xl shadow-2xl text-sm animate-scale-in z-40 inline-flex items-center gap-2">
          <BadgeCheck className="h-4 w-4 text-gold" /> {toast}
        </div>
      )}

      <MobileNav />
    </div>
  );
}
