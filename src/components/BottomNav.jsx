import { NavLink } from "react-router-dom";
import { BookText, MessageCircle, Sprout, Sun, UserRound } from "lucide-react";

const navItems = [
  { label: "Home", path: "/", icon: Sun },
  { label: "Reflect", path: "/reflect", icon: MessageCircle },
  { label: "Grow", path: "/grow", icon: Sprout },
  { label: "Journal", path: "/journal", icon: BookText },
  { label: "Identity", path: "/identity", icon: UserRound },
];

export default function BottomNav() {
  return (
    <nav className="absolute inset-x-0 bottom-0 z-10 border-t border-stone-100 bg-[#fffdfb]/95 px-3 pb-4 pt-2 shadow-[0_-12px_28px_rgba(70,45,20,0.04)]">
      <ul className="grid grid-cols-5 items-end gap-1">
        {navItems.map(({ label, path, icon: Icon }) => (
          <li key={path}>
            <NavLink
              to={path}
              className={({ isActive }) =>
                [
                  "mx-auto flex h-[58px] w-[58px] flex-col items-center justify-center gap-1 rounded-[15px] text-[11px] font-Regular transition-colors",
                  isActive
                    ? "bg-[#fff0eb] text-[#e76635]"
                    : "text-[#b8b0ad] hover:text-[#e76635]",
                ].join(" ")
              }
            >
              <Icon strokeWidth={2} className="h-5 w-5" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
