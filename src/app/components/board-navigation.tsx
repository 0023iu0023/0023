import { Home, TrendingUp, Archive, Info } from "lucide-react";
import type { ColorScheme } from "../hooks/use-random-colors";

const navItems = [
  { icon: Home, label: "Inicio", href: "#" },
  { icon: TrendingUp, label: "Populares", href: "#" },
  { icon: Archive, label: "Archivo", href: "#" },
  { icon: Info, label: "Acerca de", href: "#" },
];

interface BoardNavigationProps {
  colors: ColorScheme;
}

export function BoardNavigation({ colors }: BoardNavigationProps) {
  return (
    <nav
      className="border-b-2"
      style={{
        backgroundColor: colors.navBg,
        borderBottomColor: colors.headerBorder,
      }}
    >
      <div className="max-w-5xl mx-auto px-4 py-3 flex gap-3 justify-center flex-wrap">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-semibold transition hover:opacity-90"
              style={{
                borderColor: "rgba(255,255,255,0.16)",
                backgroundColor: "rgba(0,0,0,0.12)",
                color: "rgba(255,255,255,0.88)",
              }}
            >
              <Icon size={16} />
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
