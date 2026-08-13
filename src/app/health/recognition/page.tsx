"use client";

import { useState } from "react";
import Link from "next/link";
import { Camera, CircleDot, Droplets, Eye, ScanLine, Upload } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { QuotaBadge } from "@/components/ai/QuotaBadge";
import { capabilityEnabled, quotaExhausted, quotaText } from "@/data/ai-entitlements";
import { useAiPlan } from "@/state/ai-plan-context";

const scanTypes = [
  { label: "皮肤", note: "红肿、脱毛、皮屑", icon: ScanLine },
  { label: "口腔", note: "牙龈、牙齿状态", icon: CircleDot },
  { label: "耳道", note: "分泌物与清洁状态", icon: CircleDot },
  { label: "眼睛", note: "红肿、分泌物", icon: Eye },
  { label: "排泄物", note: "形态与颜色参考", icon: Droplets },
  { label: "呕吐物", note: "形态与异物参考", icon: Droplets },
];

export default function HealthRecognitionPage() {
  const { plan } = useAiPlan();
  const enabled = capabilityEnabled(plan, "healthScan");
  const exhausted = quotaExhausted(plan, "healthScan");
  const [selectedType, setSelectedType] = useState(scanTypes[0]);
  return (
    <MobileShell>
      <AppTopBar title="AI健康识别" showBack backHref="/" rightSlot={<QuotaBadge href={exhausted ? "/beans" : undefined}>{exhausted ? "宠豆兑换" : quotaText(plan, "healthScan")}</QuotaBadge>} />
      <main className="space-y-4 px-4 pb-4">
        <section className="relative overflow-hidden rounded-[1.2rem] bg-gradient-to-br from-[#edf7ff] to-[#f3efff] p-5">
          <p className="text-[10px] font-bold text-primary">拍照快速了解健康状况</p><h1 className="mt-1 text-[22px] font-extrabold">给爱宠做个快速检查</h1><p className="mt-2 max-w-[78%] text-[10px] leading-relaxed text-teal-muted">先选择要查看的部位，再上传或拍摄一张清晰照片。</p>
          <span className="absolute right-5 top-7 flex h-16 w-16 items-center justify-center rounded-full bg-white text-primary shadow-sm"><Camera className="h-8 w-8" /></span>
        </section>

        <section className="grid grid-cols-3 gap-2">
          {scanTypes.map((item) => {
            const Icon = item.icon;
            const selected = selectedType.label === item.label;
            return <button key={item.label} type="button" aria-pressed={selected} onClick={() => setSelectedType(item)} className={`flex min-h-[82px] flex-col items-center justify-center rounded-[0.9rem] border px-1.5 py-2 text-center transition ${selected ? "border-[#75a7e5] bg-[#dcecff] text-[#286ebd] shadow-[0_6px_16px_rgb(61_119_185/0.12)]" : "border-[#e2e8f1] bg-white text-primary-deep shadow-[0_5px_14px_rgb(55_76_107/0.04)]"}`}><span className={`flex h-8 w-8 items-center justify-center rounded-[0.7rem] ${selected ? "bg-[#bcd9fb] text-[#2167b8]" : "bg-[#eef5ff] text-primary"}`}><Icon className="h-3.5 w-3.5" /></span><strong className="mt-1.5 block text-[10px]">{item.label}</strong><small className={`mt-0.5 block max-w-full truncate text-[7px] ${selected ? "text-[#4f7da8]" : "text-teal-muted"}`}>{item.note}</small></button>;
          })}
        </section>

        <section className="rounded-[1.1rem] border border-dashed border-[#b9c9de] bg-white/72 p-5 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#edf4ff] text-primary"><Upload className="h-5 w-5" /></span><p className="mt-3 text-[12px] font-bold">上传或拍摄一张照片，识别爱宠{selectedType.label}状态</p><p className="mt-1 text-[9px] text-teal-muted">支持 JPG、PNG，建议只拍摄一个识别对象</p>
          {!enabled ? <Link href="/rights" className="pdf-blue-button mt-4 w-full">解锁健康识别</Link> : exhausted ? <Link href="/beans" className="mt-4 flex min-h-[2.65rem] w-full items-center justify-center rounded-full bg-[#fff0df] text-[10px] font-bold text-[#d97b37]">次数已用完，去宠豆中心兑换</Link> : <button type="button" className="pdf-blue-button mt-4 w-full gap-1"><Camera className="h-4 w-4" />开始识别{selectedType.label}</button>}
        </section>

        <section className="rounded-[1rem] bg-white p-4"><div className="flex items-center justify-between"><div><p className="text-[12px] font-bold">最近识别</p><p className="mt-1 text-[9px] text-teal-muted">耳道识别 · 今天09:32</p></div><span className="rounded-full bg-[#eaf7f1] px-2 py-1 text-[8px] font-bold text-[#329276]">未见明显异常</span></div></section>
      </main>
    </MobileShell>
  );
}
