"use client";

import Image from "next/image";
import Link from "next/link";
import { Camera, Shirt, Sparkles } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { QuotaBadge } from "@/components/ai/QuotaBadge";
import { capabilityEnabled, quotaExhausted, quotaText } from "@/data/ai-entitlements";
import { useAiPlan } from "@/state/ai-plan-context";
import { usePets } from "@/state/pets-context";

const styles = ["春日学院", "潮酷街头", "节日礼服", "户外探险"];

export default function DressPage() {
  const { plan } = useAiPlan();
  const { pets, selectedPetId } = usePets();
  const pet = selectedPetId === "all" ? pets[0] : pets.find((item) => item.id === selectedPetId) ?? pets[0];
  const enabled = capabilityEnabled(plan, "dress");
  const exhausted = quotaExhausted(plan, "dress");
  return <MobileShell><AppTopBar title="AI宠物换装" showBack backHref="/" rightSlot={<QuotaBadge href={exhausted ? "/beans" : undefined}>{exhausted ? "宠豆兑换" : quotaText(plan, "dress")}</QuotaBadge>} /><main className="space-y-4 px-4 pb-4"><section className="relative overflow-hidden rounded-[1.2rem] bg-gradient-to-br from-[#fff1df] to-[#ffe3d2] p-5"><p className="text-[10px] font-bold text-[#dd7f3d]">一张正面照，解锁新造型</p><h1 className="mt-1 text-[23px] font-extrabold">给{pet?.name ?? "TA"}换身新衣</h1><Shirt className="absolute right-6 top-7 h-14 w-14 text-[#ef9c62]" /></section><section className="flex flex-col items-center rounded-[1.1rem] border border-dashed border-[#e4ba98] bg-white p-5"><span className="relative h-28 w-28 overflow-hidden rounded-[1rem] bg-[#f3f4f7]"><Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt="宠物照片" fill className="object-cover" /></span><p className="mt-3 text-[11px] font-bold">上传宠物正面全身照</p><p className="mt-1 text-[9px] text-teal-muted">背景越干净，换装效果越自然</p></section><section><p className="mb-2 text-[12px] font-bold">选择风格</p><div className="grid grid-cols-2 gap-2">{styles.map((style, index) => <button type="button" key={style} className={`rounded-xl border px-3 py-3 text-left text-[10px] font-bold ${index === 0 ? "border-[#f1a56d] bg-[#fff4ea] text-[#d87835]" : "border-[#e5e8ee] bg-white"}`}>{style}</button>)}</div></section>{!enabled ? <Link href="/rights" className="pdf-blue-button w-full">解锁AI换装</Link> : exhausted ? <Link href="/beans" className="flex min-h-[2.65rem] w-full items-center justify-center rounded-full bg-[#fff0df] text-[10px] font-bold text-[#d97b37]">次数已用完，去宠豆中心兑换</Link> : <button type="button" className="pdf-blue-button w-full gap-1"><Sparkles className="h-4 w-4" />生成换装效果</button>}<button type="button" className="mx-auto flex items-center gap-1 text-[9px] text-teal-muted"><Camera className="h-3.5 w-3.5" />重新拍摄</button></main></MobileShell>;
}
