"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarCheck2, Languages, PenLine, Shirt, Sparkles, Stethoscope, FileText, Hospital, ShoppingCart, Crown, ChevronRight } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { PlanSwitcher } from "@/components/ai/PlanSwitcher";
import { usePets } from "@/state/pets-context";

const quickTools = [
  { label: "AI换装", icon: Shirt, href: "/assistant" },
  { label: "签到", icon: CalendarCheck2, href: "/profile" },
  { label: "宠物翻译", icon: Languages, href: "/assistant/chat" },
  { label: "AI起名", icon: PenLine, href: "/assistant" },
];

const features = [
  { title: "宠物助手", subtitle: "智能问答，养宠更省心", icon: Sparkles, href: "/assistant", tone: "from-[#ffb746] to-[#ffa12b]" },
  { title: "智能问诊", subtitle: "问答、拍照，快速了解情况", icon: Stethoscope, href: "/health", tone: "from-[#ff8f7d] to-[#ff7468]" },
  { title: "综合日报", subtitle: "养护、健康、情绪分档解锁", icon: FileText, href: "/report", tone: "from-[#71a7ff] to-[#4d87f6]" },
  { title: "宠物医院", subtitle: "查找附近的宠物医院", icon: Hospital, href: "/health", tone: "from-[#ff987f] to-[#ff7d6b]" },
  { title: "宠物商城", subtitle: "精选好物，一站式购齐", icon: ShoppingCart, href: "/rights", tone: "from-[#ffc04b] to-[#f4a62d]" },
  { title: "权益中心", subtitle: "查看套餐与剩余次数", icon: Crown, href: "/rights", tone: "from-[#8db8ff] to-[#6f9ff2]" },
];

export default function HomePage() {
  const { pets, selectedPetId } = usePets();
  const pet = selectedPetId === "all" ? pets[0] : pets.find((item) => item.id === selectedPetId) ?? pets[0];

  return (
    <MobileShell>
      <div className="bg-gradient-to-b from-[#fff2d5] via-[#f6f7fb] to-[#f4f6fb] pb-4">
        <AppTopBar
          rightSlot={<Link href="/pets" className="flex items-center gap-1 rounded-full bg-white px-1.5 py-1 text-[10px] font-semibold text-primary-deep shadow-sm"><span className="relative h-6 w-6 overflow-hidden rounded-full"><Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt="宠物头像" fill className="object-cover" /></span>{pet?.name ?? "添加宠物"}</Link>}
        />

        <main className="space-y-5 px-4">
          <section className="relative overflow-hidden rounded-[1.15rem] bg-gradient-to-r from-[#e68e5a] via-[#f7b45d] to-[#e78a57] px-4 py-4 text-white shadow-[0_10px_22px_rgb(210_123_62/0.2)]">
            <div className="relative z-10 max-w-[68%]">
              <p className="text-[10px] font-bold tracking-[0.12em] text-white/80">萌宠成长计划</p>
              <h2 className="mt-1 text-[20px] font-extrabold leading-tight">今天也要科学养宠</h2>
              <p className="mt-2 text-[10px] leading-relaxed text-white/85">完善档案，生成更适合{pet?.name ?? "宠物"}的养护建议</p>
              <Link href="/pets" className="mt-3 inline-flex rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#c56d38]">完善档案</Link>
            </div>
            <div className="absolute -right-2 bottom-0 h-[112px] w-[112px]">
              <Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt={pet?.name ?? "宠物"} fill className="object-contain drop-shadow-md" />
            </div>
            <span className="absolute -right-7 -top-8 h-24 w-24 rounded-full border-[16px] border-white/10" />
          </section>

          <section className="grid grid-cols-4 gap-2 px-1">
            {quickTools.map(({ label, icon: Icon, href }) => (
              <Link key={label} href={href} className="flex flex-col items-center gap-2 text-center text-[10px] font-medium text-primary-deep">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#f0944f] shadow-[0_6px_18px_rgb(71_88_115/0.08)]"><Icon className="h-5 w-5" strokeWidth={1.8}/></span>
                {label}
              </Link>
            ))}
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between px-1">
              <div><p className="text-[10px] font-semibold text-[#8b96a5]">AI能力与服务</p><h2 className="mt-0.5 text-[18px] font-bold text-primary-deep">探索</h2></div>
              <PlanSwitcher compact />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {features.map(({ title, subtitle, icon: Icon, href, tone }) => (
                <Link key={title} href={href} className={`relative min-h-[132px] overflow-hidden rounded-[1rem] bg-gradient-to-br ${tone} p-4 text-white shadow-[0_10px_22px_rgb(61_89_130/0.12)] transition active:scale-[0.98]`}>
                  <div className="relative z-10 max-w-[80%]"><h3 className="text-[15px] font-bold">{title}</h3><p className="mt-1 text-[10px] leading-relaxed text-white/82">{subtitle}</p></div>
                  <span className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/22 backdrop-blur-sm"><Icon className="h-6 w-6" strokeWidth={1.8}/></span>
                  <span className="absolute -bottom-7 -right-7 h-20 w-20 rounded-full bg-white/10" />
                </Link>
              ))}
            </div>
          </section>

          <Link href="/report" className="pdf-card flex items-center gap-3 p-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf4ff] text-primary"><FileText className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1"><p className="text-[12px] font-bold text-primary-deep">今日综合日报已更新</p><p className="mt-1 truncate text-[9px] text-teal-muted">档案概览、日常养护和健康记录集中查看</p></div>
            <ChevronRight className="h-4 w-4 text-[#a8b1be]" />
          </Link>
        </main>
      </div>
    </MobileShell>
  );
}
