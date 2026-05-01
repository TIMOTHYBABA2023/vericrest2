import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Camera, ChevronLeft, BadgeCheck, Eye } from "lucide-react";
import Logo from "../components/Logo";

export default function LivenessCheck() {
  const nav = useNavigate();
  const [phase, setPhase] = useState<"prep" | "blink" | "match" | "done">("prep");

  useEffect(() => {
    if (phase === "blink") { const t = setTimeout(() => setPhase("match"), 1800); return () => clearTimeout(t); }
    if (phase === "match") { const t = setTimeout(() => setPhase("done"), 1400); return () => clearTimeout(t); }
  }, [phase]);

  return (
    <div className="min-h-screen bg-navy text-white flex flex-col">
      <header className="px-4 sm:px-6 py-3 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-3">
          <button onClick={() => nav(-1)} className="text-white/80 hover:text-gold"><ChevronLeft /></button>
          <Logo light />
        </div>
        <span className="text-xs text-gold/80">Liveness Verification</span>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <div className="relative h-72 w-72 rounded-full border-4 border-gold/40 overflow-hidden grid place-items-center bg-black/30 animate-scale-in">
          <div className={`absolute inset-0 grid place-items-center ${phase === "blink" ? "animate-pulse" : ""}`}>
            {phase === "done" ? (
              <BadgeCheck className="h-24 w-24 text-emerald-400" />
            ) : phase === "match" ? (
              <div className="text-center">
                <div className="text-5xl font-extrabold text-gold">98%</div>
                <div className="text-xs text-white/60 mt-1">Biometric NIN Match</div>
              </div>
            ) : (
              <Camera className="h-20 w-20 text-white/50" />
            )}
          </div>
          <div className="absolute inset-0 rounded-full pointer-events-none" style={{ boxShadow: "inset 0 0 80px rgba(212,175,55,0.25)" }} />
        </div>

        <div className="text-center mt-8 max-w-sm">
          {phase === "prep" && (<>
            <h1 className="text-2xl font-bold">Position your face in the circle</h1>
            <p className="text-white/60 text-sm mt-1">We'll match against your NIN biometric record on file.</p>
            <button onClick={() => setPhase("blink")} className="btn-gold mt-6 inline-flex items-center gap-2"><Eye className="h-4 w-4" /> Start Liveness Check</button>
          </>)}
          {phase === "blink" && (<>
            <h1 className="text-2xl font-bold text-gold">Blink to Verify</h1>
            <p className="text-white/60 text-sm mt-1">Hold still and blink slowly...</p>
          </>)}
          {phase === "match" && (<>
            <h1 className="text-2xl font-bold">Matching against NIN database...</h1>
          </>)}
          {phase === "done" && (<>
            <h1 className="text-2xl font-bold text-emerald-400">Verified</h1>
            <p className="text-white/60 text-sm mt-1">Identity confirmed. Welcome back.</p>
            <Link to="/passport/kaltume" className="btn-gold mt-6 inline-block">Continue to Passport</Link>
          </>)}
        </div>
      </main>
    </div>
  );
}
