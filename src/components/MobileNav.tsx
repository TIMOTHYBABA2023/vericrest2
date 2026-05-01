import { Link, useLocation } from "react-router-dom";
import { Home, Search, ShieldCheck, Wallet, LayoutDashboard } from "lucide-react";

export default function MobileNav() {
  const { pathname } = useLocation();
  const items = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/marketplace", icon: Search, label: "Find" },
    { to: "/passport", icon: ShieldCheck, label: "Passport" },
    { to: "/escrow", icon: Wallet, label: "Pay" },
    { to: "/dashboard", icon: LayoutDashboard, label: "Estate" },
  ];
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 z-30">
      <ul className="grid grid-cols-5">
        {items.map(({ to, icon: Icon, label }) => {
          const active = pathname === to || (to !== "/" && pathname.startsWith(to));
          return (
            <li key={to}>
              <Link to={to} className={`flex flex-col items-center justify-center py-2.5 text-[11px] font-medium ${active ? "text-navy" : "text-slate-400"}`}>
                <Icon className={`h-5 w-5 mb-0.5 ${active ? "text-gold" : ""}`} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
