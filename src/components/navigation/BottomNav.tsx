"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, FileText, MessageCircleMore, UserRound } from "lucide-react";

const tabs = [
  { href: "/", label: "首页", icon: Home, match: (p: string) => p === "/" },
  { href: "/report", label: "日报", icon: FileText, match: (p: string) => p.startsWith("/report") },
  { href: "/assistant", label: "AI伙伴", icon: MessageCircleMore, match: (p: string) => p.startsWith("/assistant") },
  { href: "/profile", label: "我的", icon: UserRound, match: (p: string) => p.startsWith("/profile") || p.startsWith("/pets") || p.startsWith("/rights") },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="absolute inset-x-0 bottom-0 z-40 border-t border-[#e7ebf2] bg-white/96 px-3 pt-2 pb-[calc(.45rem+env(safe-area-inset-bottom))] backdrop-blur-md" aria-label="宠物专区主导航">
      <div className="flex justify-between">
        {tabs.map(({ href, label, icon: Icon, match }) => {
          const active = match(pathname);
          return <Link key={href} href={href} className={`flex flex-1 flex-col items-center gap-1 py-1 text-[10px] ${active ? "font-bold text-primary" : "font-medium text-[#8994a3]"}`}><Icon className="h-[21px] w-[21px]" strokeWidth={active ? 2.3 : 1.8}/><span>{label}</span></Link>;
        })}
      </div>
    </nav>
  );
}
