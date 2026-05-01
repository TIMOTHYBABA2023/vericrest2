import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, ChevronLeft, Fingerprint, BadgeCheck, Lock } from "lucide-react";
import Logo from "../components/Logo";
import MobileNav from "../components/MobileNav";

export default function Escrow() {
  const nav = useNavigate();
  const [stage, setStage] = useState<"idle" | "verifying" | "released">("idle");
  const wage = 100000, fee = 5000, total = wage + fee;
  const fmt = (n: number) => "₦" + n.toLocaleString();

  const release = () => {
    setStage("verifying");
    setTimeout(() => setStage("released"), 1400);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-10">
      <header className="bg-white border-b border-slate-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => nav(-1)} className="text-navy hover:text-gold"><ChevronLeft /></button>
            <Logo />
          </div>
          <Link to="/dashboard" className="text-xs text-slate-500 hover:text-navy">Estate View →</Link>
        </div>
      </header>

      <section className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <div className="card p-8 text-center animate-fade-in">
          <div className="mx-auto gold-shield h-24 w-24 mb-4 animate-pulse-gold">
            <ShieldCheck className="h-12 w-12" strokeWidth={2.5} />
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">VeriCrest Escrow</div>
          <h1 className="text-2xl font-bold text-navy mt-1">Funds Secured in Escrow</h1>
          <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">Wage guarantee for the worker. Fraud protection for the employer (Amina).</p>

          <div className="mt-7 text-left bg-slate-50 rounded-2xl p-5 divide-y divide-slate-200">
            <Row label="Worker Wage (Kaltume Y. – Specialist Chef)" value={fmt(wage)} />
            <Row label="VeriCrest Service Fee (5%)" value={fmt(fee)} />
            <div className="pt-3 flex items-center justify-between">
              <div className="font-bold text-navy">Total Secure Payment</div>
              <div className="font-extrabold text-navy text-xl">{fmt(total)}</div>
            </div>
          </div>

          <div className="mt-6 inline-flex items-center gap-2 text-xs text-slate-500 bg-slate-50 border border-slate-200 px-3 py-2 rounded-full">
            <Lock className="h-3.5 w-3.5 text-gold" /> Bank-grade encryption · Held by VeriCrest Trust Custody
          </div>

          {stage !== "released" && (
            <button onClick={release} disabled={stage === "verifying"} className="btn-gold w-full mt-6 inline-flex items-center justify-center gap-2 disabled:opacity-70">
              <Fingerprint className="h-5 w-5" />
              {stage === "verifying" ? "Verifying biometric..." : "Confirm Biometric Release"}
            </button>
          )}

          {stage === "released" && (
            <div className="mt-6 animate-scale-in">
              <div className="mx-auto h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 grid place-items-center mb-2">
                <BadgeCheck className="h-9 w-9" />
              </div>
              <div className="font-bold text-navy">Funds released to Kaltume Y.</div>
              <div className="text-xs text-slate-500 mt-0.5">Settlement Ref #VC-{Math.floor(Math.random() * 90000) + 10000}</div>
              <Link to="/dashboard" className="btn-navy inline-block mt-4 text-sm">View Audit Trail</Link>
            </div>
          )}
        </div>
      </section>

      <MobileNav />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="text-sm text-slate-600 pr-2">{label}</div>
      <div className="font-semibold text-navy">{value}</div>
    </div>
  );
}
