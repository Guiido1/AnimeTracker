import Link from "next/link";
import { BarChart3, Clapperboard, Heart, ListChecks, Settings } from "lucide-react";

const links = [
  { href: "/", label: "Catalogo", icon: Clapperboard },
  { href: "/favorites", label: "Favoritos", icon: Heart },
  { href: "/watchlist", label: "Watchlist", icon: ListChecks },
  { href: "/admin", label: "Admin", icon: Settings }
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600 font-bold">AT</div>
        <div>
          <strong className="block">AnimeTracker</strong>
          <span className="text-sm text-slate-300">Enterprise</span>
        </div>
      </div>
      <nav className="grid gap-2">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-200 hover:bg-white/10" href={link.href} key={link.href}>
              <Icon size={18} />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-8 rounded-lg bg-white/10 p-4">
        <BarChart3 size={20} />
        <p className="mt-3 text-sm text-slate-200">Catalogo preparado para busqueda, filtros y paginacion real.</p>
      </div>
    </aside>
  );
}
