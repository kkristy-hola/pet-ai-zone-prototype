export function QuotaBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex min-h-7 items-center justify-center whitespace-nowrap rounded-full bg-[#fff0df] px-2 text-[8px] font-bold leading-tight text-[#d97b37]">
      {children}
    </span>
  );
}
