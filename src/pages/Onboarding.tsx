import { Link } from "react-router-dom";
import { ShieldCheck, Briefcase, UserCheck, ArrowRight, Lock, BadgeCheck, MapPin } from "lucide-react";
import Logo from "../components/Logo";

export default function Onboarding() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between bg-white/80 backdrop-blur border-b border-slate-100">
        <Logo />
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5 text-gold" /> Localized to Jos, Plateau State
        </div>
      </header>

      {/* HERO */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-light text-white py-12 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #D4AF37 0, transparent 40%), radial-gradient(circle at 80% 60%, #D4AF37 0, transparent 40%)" }} />
        <div className="relative max-w-3xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-gold/40 text-gold text-xs font-semibold tracking-wider uppercase mb-6">
            <Lock className="h-3 w-3" /> Bank-Grade Trust Infrastructure
          </div>
          <div className="mx-auto mb-6 gold-shield h-28 w-28 animate-pulse-gold">
            <ShieldCheck className="h-14 w-14" strokeWidth={2.4} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
            The <span className="text-gold">VeriCrest</span> Verified Badge
          </h1>
          <p className="text-white/70 max-w-xl mx-auto">
            Localized trust for hiring household and specialized professionals across Jos. Choose your side of the marketplace.
          </p>
        </div>
      </section>

      {/* SPLIT */}
      <section className="grid md:grid-cols-2 flex-1">
        <Link to="/marketplace" className="group bg-navy text-white p-10 sm:p-14 flex flex-col justify-between hover:bg-navy-light transition-all duration-200 border-b md:border-b-0 md:border-r border-gold/20">
          <div>
            <Briefcase className="h-10 w-10 text-gold mb-6" />
            <h2 className="text-3xl font-bold mb-2">Hire Local Professionals</h2>
            <p className="text-white/70 max-w-sm">For employers like Ngozi in Rayfield. Browse NIN-verified, health-cleared chefs, drivers, nannies and more.</p>
          </div>
          <div className="mt-10 inline-flex items-center gap-2 text-gold font-semibold group-hover:gap-4 transition-all">
            Enter Marketplace <ArrowRight className="h-5 w-5" />
          </div>
        </Link>

        <Link to="/passport/kaltume" className="group bg-white p-10 sm:p-14 flex flex-col justify-between hover:bg-slate-50 transition-all duration-200">
          <div>
            <UserCheck className="h-10 w-10 text-navy mb-6" />
            <h2 className="text-3xl font-bold text-navy mb-2">Get Verified & Find Work</h2>
            <p className="text-slate-600 max-w-sm">For artisans like Kaltume and Istifanus. Build your portable Trust Passport and win premium clients.</p>
          </div>
          <div className="mt-10 inline-flex items-center gap-2 text-navy font-semibold group-hover:gap-4 transition-all">
            Build My Passport <ArrowRight className="h-5 w-5" />
          </div>
        </Link>
      </section>

      <section className="bg-white border-t border-slate-100 py-6 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {[
            { icon: BadgeCheck, label: "NIN Biometric Match" },
            { icon: ShieldCheck, label: "Escrow-Backed Wages" },
            { icon: Lock, label: "Encrypted Audit Trail" },
            { icon: MapPin, label: "Built for Jos" },
          ].map((f) => (
            <div key={f.label} className="flex flex-col items-center gap-1.5">
              <f.icon className="h-5 w-5 text-gold" />
              <div className="text-xs font-semibold text-navy">{f.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
