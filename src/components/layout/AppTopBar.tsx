import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export const APP_TOPBAR_TITLE_CLASS = "truncate text-[17px] font-bold text-primary-deep";
export const APP_TOPBAR_INSET_X = "px-4";
export const APP_TOPBAR_SAFE_TOP = "pt-[max(.55rem,env(safe-area-inset-top))]";
export const APP_TOPBAR_BACK_CLASS = "flex h-9 w-9 items-center justify-center rounded-full text-primary-deep active:bg-black/[0.04]";

type Props = {
  title?: string;
  showBack?: boolean;
  backHref?: string;
  rightSlot?: ReactNode;
  subtitle?: string;
};

export function AppTopBar({ title = "宠物专区", showBack = false, backHref = "/", rightSlot, subtitle }: Props) {
  return (
    <header className="grid min-h-[3.8rem] grid-cols-[3.25rem_1fr_3.25rem] items-center px-4 pt-[max(.55rem,env(safe-area-inset-top))] pb-2">
      <div>
        {showBack ? <Link href={backHref} aria-label="返回" className="flex h-9 w-9 items-center justify-center rounded-full text-primary-deep active:bg-black/[0.04]"><ChevronLeft className="h-5 w-5" /></Link> : null}
      </div>
      <div className="min-w-0 text-center">
        <h1 className="truncate text-[17px] font-bold text-primary-deep">{title}</h1>
        {subtitle ? <p className="mt-0.5 truncate text-[10px] text-teal-muted">{subtitle}</p> : null}
      </div>
      <div className="flex justify-end">{rightSlot}</div>
    </header>
  );
}
