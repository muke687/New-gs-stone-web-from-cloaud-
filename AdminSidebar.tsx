"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminSignOut } from "@/lib/admin-auth";

const nav = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "⬜" },
  { href: "/admin/products", label: "Products", icon: "◈" },
  { href: "/admin/categories", label: "Categories", icon: "◧" },
  { href: "/admin/subcategories", label: "Subcategories", icon: "◫" },
  { href: "/admin/settings", label: "Site Settings", icon: "◎" },
];

export default function AdminSidebar() {
  const path = usePathname();
  return (
    <aside className="flex h-screen w-56 flex-col border-r border-white/10 bg-[#111]">
      <div className="border-b border-white/10 px-6 py-5">
        <p className="font-serif text-base text-white">GS Stone Crafts</p>
        <p className="text-[10px] uppercase tracking-widest text-white/30">Admin</p>
      </div>
      <nav className="flex-1 overflow-y-auto py-4">
        {nav.map((n) => {
          const active = path.startsWith(n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              className={`flex items-center gap-3 px-6 py-3 text-xs uppercase tracking-widest transition-colors ${active ? "bg-[#B08D57]/20 text-[#B08D57]" : "text-white/50 hover:text-white"}`}
            >
              <span>{n.icon}</span>
              {n.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-4">
        <button
          onClick={adminSignOut}
          className="w-full border border-white/10 py-2 text-xs uppercase tracking-widest text-white/40 hover:border-red-500/50 hover:text-red-400 transition-colors"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}
