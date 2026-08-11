import { Bone, Gift, Package, ShoppingCart } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";

const items = [
  { name: "天然低敏主粮", price: "¥129", icon: Bone, tone: "bg-[#fff1df] text-[#d9893f]" },
  { name: "日常清洁护理包", price: "¥59", icon: Package, tone: "bg-[#eef5ff] text-primary" },
  { name: "益智互动玩具", price: "¥39", icon: Gift, tone: "bg-[#fff0f3] text-[#d66d8e]" },
  { name: "宠物外出随行杯", price: "¥49", icon: ShoppingCart, tone: "bg-[#edf8f3] text-[#3a9d83]" },
];

export default function MallPage() {
  return <MobileShell><AppTopBar title="宠物商城" showBack backHref="/" /><main className="space-y-4 px-4 pb-4"><section className="rounded-[1.2rem] bg-gradient-to-r from-[#ffc04b] to-[#f2a33a] p-5 text-white"><p className="text-[10px] font-bold text-white/78">精选宠物好物</p><h1 className="mt-1 text-[23px] font-extrabold">科学养宠，一站购齐</h1><p className="mt-2 text-[10px] text-white/84">根据宠物档案推荐适合的日常用品</p></section><div className="grid grid-cols-2 gap-3">{items.map(({ name, price, icon: Icon, tone }) => <article key={name} className="rounded-[1rem] bg-white p-3 shadow-[0_7px_20px_rgb(55_76_107/0.05)]"><span className={`flex h-24 items-center justify-center rounded-xl ${tone}`}><Icon className="h-9 w-9" /></span><h2 className="mt-3 text-[11px] font-bold">{name}</h2><div className="mt-2 flex items-center justify-between"><strong className="text-[13px] text-[#e47b34]">{price}</strong><button type="button" className="flex h-7 w-7 items-center justify-center rounded-full bg-[#edf4ff] text-primary" aria-label="加入购物车"><ShoppingCart className="h-3.5 w-3.5" /></button></div></article>)}</div></main></MobileShell>;
}

