import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <div className="gold-shield h-9 w-9 group-hover:scale-105 transition-transform">
        <ShieldCheck className="h-5 w-5" strokeWidth={2.5} />
      </div>
      <div className={`leading-tight ${light ? "text-white" : "text-navy"}`}>
        <div className="font-extrabold tracking-tight text-lg">VeriCrest</div>
        <div className="text-[10px] uppercase tracking-[0.18em] opacity-70">Jos Protocol</div>
      </div>
    </Link>
  );
}
