"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Coins,
  Crown,
  FileText,
  HeartPulse,
  Hospital,
  MessageCircleMore,
  PawPrint,
  ScanLine,
  Shirt,
  ShoppingCart,
  SmilePlus,
  Sparkles,
  Settings2,
  Stethoscope,
  WandSparkles,
} from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { PetPickerSheet } from "@/components/pets/PetPickerSheet";
import { useAiPlan } from "@/state/ai-plan-context";
import { usePets } from "@/state/pets-context";

const quickTools: { label: string; icon: typeof Shirt; href: string; tint: string }[] = [
  { label: "宠豆中心", icon: Coins, href: "/beans", tint: "bg-[#fff0cf] text-[#d9822f]" },
  { label: "设备控制", icon: Settings2, href: "/profile/device?from=home", tint: "bg-[#eaf6f3] text-[#45937f]" },
  { label: "AI变装", icon: Shirt, href: "/play/dress", tint: "bg-[#fff1df] text-[#ee8b3f]" },
  { label: "AI表情包", icon: SmilePlus, href: "/play/emoji", tint: "bg-[#fff0e9] text-[#ee775a]" },
  { label: "宠物聊天", icon: MessageCircleMore, href: "/assistant/chat", tint: "bg-[#fff2e8] text-[#ef7d56]" },
  { label: "健康识别", icon: ScanLine, href: "/health/recognition", tint: "bg-[#fff3df] text-[#e69037]" },
  { label: "AI取名", icon: WandSparkles, href: "/play/name", tint: "bg-[#f2edff] text-[#8b6fd0]" },
];

const features: {
  title: string;
  subtitle: string;
  icon: typeof Stethoscope;
  href: string;
  tone: string;
}[] = [
  { title: "智能问诊", subtitle: "描述症状，获得健康参考", icon: Stethoscope, href: "/health/consult", tone: "from-[#ff8f7d] to-[#ff7569]" },
  { title: "情绪识别", subtitle: "看表情、听声音了解状态", icon: HeartPulse, href: "/emotion", tone: "from-[#f5a27f] to-[#ef826f]" },
  { title: "宠物医院", subtitle: "查询附近宠物医院", icon: Hospital, href: "/hospital", tone: "from-[#ff957e] to-[#ff786b]" },
  { title: "宠物商城", subtitle: "精选好物，一站式购齐", icon: ShoppingCart, href: "/mall", tone: "from-[#ffc04b] to-[#f3a42e]" },
];

export default function HomePage() {
  const [showPets, setShowPets] = useState(false);
  const { plan, labels } = useAiPlan();
  const { pets, selectedPetId } = usePets();
  const pet = selectedPetId === "all" ? pets[0] : pets.find((item) => item.id === selectedPetId) ?? pets[0];

  return (
    <MobileShell>
      <div className="min-h-full bg-gradient-to-b from-[#fff0cf] via-[#f7f8fb] to-[#f4f6fb] pb-5">
        <AppTopBar
          rightSlot={
            <button type="button" onClick={() => setShowPets(true)} className="flex max-w-[92px] items-center gap-1 rounded-full bg-white px-1.5 py-1 text-[10px] font-semibold text-primary-deep shadow-sm">
              <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full bg-[#eef1f5]"><Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt="宠物头像" fill priority className="object-cover" /></span>
              <span className="truncate">{pet?.name ?? "添加宠物"}</span><ChevronDown className="h-3 w-3 shrink-0 text-[#8a94a2]" />
            </button>
          }
        />

        <main className="space-y-5 px-4">
          <section className="relative overflow-hidden rounded-[1.15rem] border border-[#f1c990] bg-[linear-gradient(120deg,#f2c17c_0%,#e89b5f_46%,#f4c382_100%)] px-4 py-4 text-[#7d391e] shadow-[0_10px_22px_rgb(210_123_62/0.18)]">
            <div className="relative z-10 max-w-[70%]">
              <p className="text-[10px] font-extrabold tracking-[0.14em] text-[#a24e2b]">萌宠AI生活节</p>
              <h2 className="mt-1 text-[21px] font-black leading-tight">“宠”爱有新意</h2>
              <p className="mt-1.5 text-[10px] leading-relaxed text-[#8f512f]">体验AI换装与表情包，记录{pet?.name ?? "宠物"}的有趣瞬间</p>
            </div>
            <div className="absolute -bottom-4 right-2 h-[105px] w-[105px]"><Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt={pet?.name ?? "宠物"} fill priority className="object-contain drop-shadow-md" /></div>
            <Sparkles className="absolute right-[94px] top-4 h-5 w-5 text-[#fff2bd]" />
            <span className="absolute -left-4 -top-8 h-20 w-20 rounded-full border-[13px] border-white/13" />
          </section>

          <Link href="/report" className="flex items-center gap-3 rounded-[1rem] border border-[#f1d6b9] bg-white p-3.5 shadow-[0_8px_22px_rgb(85_61_41/0.06)]">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff0df] text-[#e2873d]"><FileText className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1"><div className="flex items-center gap-2"><p className="text-[12px] font-bold text-primary-deep">{pet?.name ?? "宠物"}的综合日报</p><span className="rounded-full bg-[#fff3e3] px-1.5 py-0.5 text-[7px] font-bold text-[#df7e38]">今日已更新</span></div><p className="mt-1 truncate text-[9px] text-teal-muted">知识、健康、情绪与设备信息集中展示</p></div>
            <span className="text-[9px] font-bold text-[#df7e38]">查看</span>
          </Link>

          <Link href="/rights" className="flex items-center gap-3 rounded-[0.95rem] border border-[#f0dcc7] bg-[#fff8ef] px-3.5 py-2.5 shadow-[0_5px_16px_rgb(157_102_55/0.045)]">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#ffe9c9] text-[#d98038]"><Crown className="h-4 w-4" /></span>
            <span className="min-w-0 flex-1"><small className="block text-[8px] text-[#9a7c61]">当前套餐</small><strong className="mt-0.5 block truncate text-[10px] text-primary-deep">{labels[plan]}</strong></span>
            <span className="flex items-center gap-0.5 text-[9px] font-bold text-[#d67a36]">解锁更多福利<ChevronRight className="h-3.5 w-3.5" /></span>
          </Link>

          <section className="-mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex w-max snap-x snap-mandatory gap-3 pr-8">
            {quickTools.map(({ label, icon: Icon, href, tint }) => (
              <Link key={label} href={href} className="group flex w-[66px] shrink-0 snap-start flex-col items-center gap-1.5 text-center">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-[0_6px_18px_rgb(71_88_115/0.08)] transition group-active:scale-95 ${tint}`}><Icon className="h-5 w-5" strokeWidth={1.8} /></span>
                <span className="w-full truncate text-[10px] font-semibold text-primary-deep">{label}</span>
              </Link>
            ))}
            </div>
          </section>

          <section>
            <div className="mb-3 px-0.5">
              <h2 className="text-[19px] font-bold text-primary-deep">探索</h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {features.map(({ title, subtitle, icon: Icon, href, tone }) => (
                <Link key={title} href={href} className={`relative min-h-[128px] overflow-hidden rounded-[1rem] bg-gradient-to-br ${tone} p-4 text-white shadow-[0_10px_22px_rgb(61_89_130/0.12)] transition active:scale-[0.98]`}>
                  <div className="relative z-10 max-w-[82%]"><h3 className="text-[15px] font-bold">{title}</h3><p className="mt-1 text-[9px] leading-relaxed text-white/86">{subtitle}</p></div>
                  <span className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/22 backdrop-blur-sm"><Icon className="h-6 w-6" strokeWidth={1.8} /></span>
                  <span className="absolute -bottom-7 -right-7 h-20 w-20 rounded-full bg-white/10" />
                </Link>
              ))}
            </div>
          </section>

          <Link
            href="/community"
            aria-label="进入宠友圈，当前待开放"
            className="group relative flex min-h-[92px] items-center overflow-hidden rounded-[1.15rem] border border-[#f2ceb3] bg-[linear-gradient(110deg,#fff7ea_0%,#ffe9df_58%,#ffe0d0_100%)] px-3.5 py-3 shadow-[0_9px_24px_rgb(154_91_57/0.09)] transition active:scale-[0.985]"
          >
            <div className="relative h-[62px] w-[82px] shrink-0" aria-hidden>
              <span className="absolute left-1 top-2 h-[50px] w-[45px] -rotate-[7deg] overflow-hidden rounded-[0.8rem] border-[3px] border-white bg-[#f7d9b8] shadow-[0_6px_12px_rgb(106_70_44/0.14)]">
                <Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt="" fill className="object-cover" />
              </span>
              <span className="absolute right-1 top-0 flex h-[48px] w-[43px] rotate-[8deg] items-center justify-center rounded-[0.8rem] border-[3px] border-white bg-[#ffd6cf] text-[#e87964] shadow-[0_6px_12px_rgb(106_70_44/0.13)]">
                <PawPrint className="h-6 w-6" strokeWidth={1.9} />
              </span>
              <span className="absolute bottom-0 right-0 rounded-full border-2 border-white bg-[#f6a061] px-1.5 py-0.5 text-[7px] font-black text-white">Hi!</span>
            </div>

            <div className="min-w-0 flex-1 pl-2">
              <div className="flex items-center gap-1.5">
                <h2 className="text-[14px] font-black text-[#5f392e]">宠友圈</h2>
                <span className="rounded-full bg-white/75 px-1.5 py-0.5 text-[7px] font-bold text-[#cf7259]">待开放</span>
              </div>
              <p className="mt-1 text-[9px] leading-relaxed text-[#9a6859]">晒萌宠日常，遇见更多可爱伙伴</p>
            </div>

            <span className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/70 text-[#dc8064] shadow-sm transition-transform group-active:translate-x-0.5">
              <ChevronRight className="h-4 w-4" />
            </span>
            <PawPrint className="absolute -bottom-2 right-11 h-9 w-9 rotate-[-18deg] text-white/35" aria-hidden />
          </Link>

        </main>
      </div>
      {showPets ? <PetPickerSheet onClose={() => setShowPets(false)} /> : null}
    </MobileShell>
  );
}
