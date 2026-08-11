import { Hospital, MapPin, Phone, SlidersHorizontal } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";

const hospitals = [
  { name: "派希德皮卡丘宠物总院", address: "浙江省杭州市拱墅区丰潭路710号", open: "09:00至21:00" },
  { name: "瑞辰华诺爱侣（上海）宠物医院", address: "上海市静安区沪太路1118弄19号1楼", open: "09:00至22:00" },
  { name: "芭比堂动物医院", address: "浙江省杭州市西湖区文三路", open: "08:30至21:30" },
];

export default function HospitalPage() {
  return <MobileShell><AppTopBar title="动物医院" showBack backHref="/" rightSlot={<button type="button" className="flex items-center gap-1 text-[9px] font-bold text-primary"><SlidersHorizontal className="h-3.5 w-3.5" />地区筛选</button>} /><main className="space-y-3 bg-[#f3f4f6] px-4 pb-4"><p className="py-1 text-[10px] text-teal-muted">当前地区：<strong className="text-primary">全国</strong></p>{hospitals.map((item) => <article key={item.name} className="overflow-hidden rounded-[1rem] bg-white shadow-[0_7px_20px_rgb(50_67_92/0.06)]"><div className="flex items-start gap-3 p-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eef7f3] text-[#36a17f]"><Hospital className="h-6 w-6" /></span><div className="min-w-0"><h2 className="text-[12px] font-bold">{item.name}</h2><p className="mt-1 text-[9px] leading-relaxed text-teal-muted">{item.address}</p><span className="mt-2 inline-flex rounded-full bg-[#eaf7ef] px-2 py-1 text-[8px] text-[#35916f]">中心医院</span></div></div><div className="flex flex-wrap gap-1 border-y border-[#eef0f3] px-4 py-3">{["内科","皮肤科","猫病医学","肿瘤科","心脏科","牙科","眼科"].map((tag) => <span key={tag} className="rounded bg-[#edf7ff] px-2 py-1 text-[8px] text-[#4d91c8]">{tag}</span>)}</div><div className="flex items-center justify-between px-4 py-3"><p className="text-[9px] font-bold text-[#49a073]">营业中 <span className="font-normal text-teal-muted">{item.open}</span></p><div className="flex gap-2"><button type="button" className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#6eb995] text-[#43a177]" aria-label="查看地图"><MapPin className="h-4 w-4" /></button><button type="button" className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#6ca8e9] text-primary" aria-label="拨打电话"><Phone className="h-4 w-4" /></button></div></div></article>)}</main></MobileShell>;
}

