import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Star, ShieldCheck, Heart, Languages, ChevronLeft, BadgeCheck } from "lucide-react";
import Logo from "../components/Logo";
import MobileNav from "../components/MobileNav";
import { WORKERS } from "../lib/data";

type Filter = "nin" | "health" | "hausa" | "berom" | "angas";

export default function Marketplace() {
  const [filters, setFilters] = useState<Set<Filter>>(new Set(["nin"]));
  const [query, setQuery] = useState("");

  const toggle = (f: Filter) => {
    const n = new Set(filters);
    n.has(f) ? n.delete(f) : n.add(f);
    setFilters(n);
  };

  const results = useMemo(() => {
    return WORKERS.filter((w) => {
      if (filters.has("nin") && !w.ninVerified) return false;
      if (filters.has("health") && !w.healthCleared) return false;
      if (filters.has("hausa") && !w.languages.includes("Hausa")) return false;
      if (filters.has("berom") && !w.languages.includes("Berom")) return false;
      if (filters.has("angas") && !w.languages.includes("Angas")) return false;
      if (query && !(`${w.name} ${w.role} ${w.area}`.toLowerCase().includes(query.toLowerCase()))) return false;
      return true;
    });
  }, [filters, query]);

  const pill = (f: Filter, label: string, Icon: any) => (
    <button onClick={() => toggle(f)} className={`pill ${filters.has(f) ? "pill-on" : "pill-off"}`}>
      <Icon className="h-3.5 w-3.5" /> {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-0">
      <header className="bg-white border-b border-slate-100 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-navy hover:text-gold md:hidden"><ChevronLeft /></Link>
            <Logo />
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-gold" /> Rayfield, Jos
          </div>
        </div>
      </header>

      <section className="bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-1">Find verified professionals</h1>
          <p className="text-white/60 text-sm mb-5">Filtered for trust. Localized for Jos.</p>
          <div className="bg-white rounded-2xl flex items-center gap-2 px-4 py-3 shadow-xl">
            <Search className="h-5 w-5 text-navy" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find Specialized Staff near Rayfield, Jos..."
              className="flex-1 outline-none text-navy placeholder:text-slate-400 text-sm"
            />
            <span className="hidden sm:inline-flex items-center gap-1 text-xs text-slate-500"><MapPin className="h-3 w-3" /> Jos</span>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-5">
        <div className="flex flex-wrap gap-2">
          {pill("nin", "NIN-Verified Only", ShieldCheck)}
          {pill("health", "Health-Cleared", Heart)}
          {pill("hausa", "Lang: Hausa", Languages)}
          {pill("berom", "Lang: Berom", Languages)}
          {pill("angas", "Lang: Angas", Languages)}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map((w) => (
          <Link to={`/passport/${w.id}`} key={w.id} className="card p-4 animate-fade-in flex gap-4">
            <div className="relative shrink-0">
              <img src={w.photo} alt={w.name} className="h-20 w-20 rounded-xl object-cover" />
              {w.ninVerified && (
                <div className="absolute -bottom-1.5 -right-1.5 gold-shield h-7 w-7" title="NIN Verified">
                  <BadgeCheck className="h-4 w-4" strokeWidth={2.6} />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-bold text-navy truncate">{w.name}</div>
                  <div className="text-xs text-slate-500">{w.role}</div>
                </div>
                <div className="flex items-center gap-1 text-gold font-semibold text-sm">
                  <Star className="h-4 w-4 fill-gold" /> {w.rating.toFixed(1)}
                </div>
              </div>
              <div className="mt-2 flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-navy/5 text-navy rounded-full text-[11px]">
                  <MapPin className="h-3 w-3" /> {w.area}
                </span>
                {w.healthCleared && <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full text-[11px]">Health-Cleared</span>}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                  <div className="gold-shield h-5 w-5"><ShieldCheck className="h-3 w-3" /></div>
                  Reputation <span className="font-bold text-navy">{w.reputation}/1000</span>
                </div>
                <span className="text-xs text-navy font-semibold">View →</span>
              </div>
            </div>
          </Link>
        ))}
        {results.length === 0 && (
          <div className="col-span-full text-center text-slate-400 py-16">No professionals match these filters.</div>
        )}
      </section>

      <MobileNav />
    </div>
  );
}
