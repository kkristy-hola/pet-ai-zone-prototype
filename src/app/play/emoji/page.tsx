"use client";

import Image from "next/image";
import Link from "next/link";
import { ImageIcon, SmilePlus, Sparkles } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { QuotaBadge } from "@/components/ai/QuotaBadge";
import { capabilityEnabled, quotaExhausted, quotaText } from "@/data/ai-entitlements";
import { useAiPlan } from "@/state/ai-plan-context";
import { usePets } from "@/state/pets-context";

export default function EmojiPage() {
  const { plan } = useAiPlan();
  const { pets, selectedPetId } = usePets();
  const pet = selectedPetId === "all" ? pets[0] : pets.find((item) => item.id === selectedPetId) ?? pets[0];
  const enabled = capabilityEnabled(plan, "emoji");
  const exhausted = quotaExhausted(plan, "emoji");
  return <MobileShell><AppTopBar title="AI宠物表情包" showBack backHref="/" rightSlot={<QuotaBadge href={exhausted ? "/beans" : undefined}>{exhausted ? "宠豆兑换" : quotaText(plan, "emoji")}</QuotaBadge>} /><main className="space-y-4 px-4 pb-4"><section className="relative overflow-hidden rounded-[1.2rem] bg-gradient-to-br from-[#fff0ed] to-[#f3ecff] p-5"><p className="text-[10px] font-bold text-[#ce6b76]">把可爱变成聊天表情</p><h1 className="mt-1 text-[23px] font-extrabold">生成{pet?.name ?? "TA"}的专属表情包</h1><SmilePlus className="absolute right-6 top-7 h-14 w-14 text-[#d98aa0]" /></section><section className="rounded-[1.1rem] bg-white p-4"><div className="flex items-center gap-4"><span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[1rem] bg-[#f2f3f6]"><Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt="宠物照片" fill className="object-cover" /></span><div><p className="text-[12px] font-bold">选择一张清晰照片</p><p className="mt-1 text-[9px] leading-relaxed text-teal-muted">建议正脸无遮挡，表情自然。</p><button type="button" className="mt-3 flex items-center gap-1 text-[9px] font-bold text-primary"><ImageIcon className="h-3.5 w-3.5" />更换照片</button></div></div></section><section><p className="mb-2 text-[12px] font-bold">预览文案</p><div className="grid grid-cols-2 gap-2">{["收到！", "贴贴", "今天超乖", "不想动啦"].map((text) => <div key={text} className="rounded-xl bg-white p-3 text-center text-[11px] font-bold shadow-sm">{text}</div>)}</div></section>{!enabled ? <Link href="/rights" className="pdf-blue-button w-full">解锁AI表情包</Link> : exhausted ? <Link href="/beans" className="flex min-h-[2.65rem] w-full items-center justify-center rounded-full bg-[#fff0df] text-[10px] font-bold text-[#d97b37]">次数已用完，去宠豆中心兑换</Link> : <button type="button" className="pdf-blue-button w-full gap-1"><Sparkles className="h-4 w-4" />生成4张表情包</button>}</main></MobileShell>;
}
