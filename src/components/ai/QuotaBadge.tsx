import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function QuotaBadge({ children, href }: { children: React.ReactNode; href?: string }) {
  const className = "inline-flex min-h-7 items-center justify-center whitespace-nowrap rounded-full bg-[#fff0df] px-2 text-[8px] font-bold leading-tight text-[#d97b37]";

  if (href) {
    return (
      <Link href={href} className={`${className} gap-0.5`} aria-label="次数已用完，去宠豆中心兑换">
        {children}<ChevronRight className="h-3 w-3" />
      </Link>
    );
  }

  return (
    <span className={className}>
      {children}
    </span>
  );
}
