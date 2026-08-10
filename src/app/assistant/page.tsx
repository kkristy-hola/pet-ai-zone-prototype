"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MessageCircleMore, BookOpenText, Sparkles, Languages, CalendarDays } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { PlanSwitcher } from "@/components/ai/PlanSwitcher";
import { usePets } from "@/state/pets-context";
import { useAiPlan } from "@/state/ai-plan-context";

export default function AssistantPage() {
  const { pets, selectedPetId } = usePets();
  const { plan } = useAiPlan();
  const pet = selectedPetId === "all" ? pets[0] : pets.find((item) => item.id === selectedPetId) ?? pets[0];
  const dailyUnlocked = ["daily", "science", "lifecycle"].includes(plan);

  return (
    <MobileShell>
      <AppTopBar title="宠物助手" rightSlot={<PlanSwitcher compact />} />
      <main className="space-y-4 px-4">
        <section className="pdf-glow relative overflow-hidden rounded-[1.25rem] border border-white p-5 shadow-[0_10px_28px_rgb(70_100_143/0.08)]">
          <div className="relative z-10 max-w-[66%]"><p className="text-[10px] font-bold text-primary">萌宠AI伙伴</p><h2 className="mt-1 text-[24px] font-extrabold leading-tight text-primary-deep">和{pet?.name ?? "TA"}聊聊</h2><p className="mt-2 text-[11px] leading-relaxed text-teal-muted">把知识问答变成陪伴式对话：先听TA回应，再看养宠建议。</p><Link href="/assistant/chat" className="pdf-blue-button mt-4 px-5">开始聊天</Link></div>
          <div className="absolute -bottom-3 -right-1 h-[132px] w-[132px]"><Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt={pet?.name ?? "宠物"} fill className="object-contain" /></div>
        </section>

        <section>
          <div className="mb-2 flex items-end justify-between px-1"><div><p className="text-[10px] text-teal-muted">常用能力</p><h2 className="text-[17px] font-bold text-primary-deep">今天想做什么</h2></div></div>
          <div className="space-y-2.5">
            <Link href="/assistant/chat" className="pdf-card flex items-center gap-3 p-3.5"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf4ff] text-primary"><MessageCircleMore className="h-5 w-5" /></span><div className="flex-1"><p className="text-[13px] font-bold">和TA聊聊</p><p className="mt-1 text-[10px] text-teal-muted">宠物回应 + 客观养宠建议</p></div><ChevronRight className="h-4 w-4 text-[#aab3c0]" /></Link>
            <Link href="/assistant/chat" className="pdf-card flex items-center gap-3 p-3.5"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fff1e7] text-[#ee7f4d]"><BookOpenText className="h-5 w-5" /></span><div className="flex-1"><p className="text-[13px] font-bold">养宠知识问答</p><p className="mt-1 text-[10px] text-teal-muted">饮食、护理、行为等常见问题</p></div><ChevronRight className="h-4 w-4 text-[#aab3c0]" /></Link>
            <Link href={dailyUnlocked ? "/report" : "/rights"} className="pdf-card flex items-center gap-3 p-3.5"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e8f7f2] text-[#3ba68e]"><CalendarDays className="h-5 w-5" /></span><div className="flex-1"><div className="flex items-center gap-2"><p className="text-[13px] font-bold">个性化日常养护建议</p>{!dailyUnlocked ? <span className="rounded-full bg-[#f0f2f6] px-2 py-0.5 text-[8px] font-bold text-[#8a95a4]">待解锁</span> : null}</div><p className="mt-1 text-[10px] text-teal-muted">根据档案和记录生成当日建议</p></div><ChevronRight className="h-4 w-4 text-[#aab3c0]" /></Link>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3">
          <Link href="/assistant/chat" className="rounded-[1.15rem] bg-gradient-to-br from-[#f3eafe] to-[#e8eefe] p-4"><Languages className="h-5 w-5 text-[#8067c6]"/><p className="mt-5 text-[13px] font-bold">宠物翻译</p><p className="mt-1 text-[9px] leading-relaxed text-teal-muted">理解面部、声音和吠叫状态</p></Link>
          <Link href="/report" className="rounded-[1.15rem] bg-gradient-to-br from-[#fff0e7] to-[#ffe4d8] p-4"><Sparkles className="h-5 w-5 text-[#e8784f]"/><p className="mt-5 text-[13px] font-bold">查看日报</p><p className="mt-1 text-[9px] leading-relaxed text-teal-muted">回顾今天新增的陪伴记录</p></Link>
        </section>
      </main>
    </MobileShell>
  );
}
