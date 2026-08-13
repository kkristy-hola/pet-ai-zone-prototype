"use client";

import Link from "next/link";
import { Camera, Mic, ScanFace, Upload } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { QuotaBadge } from "@/components/ai/QuotaBadge";
import { capabilityEnabled, quotaExhausted, quotaText } from "@/data/ai-entitlements";
import { useAiPlan } from "@/state/ai-plan-context";

export default function EmotionPage() {
  const { plan } = useAiPlan();
  const faceEnabled = capabilityEnabled(plan, "faceEmotion");
  const voiceEnabled = capabilityEnabled(plan, "voiceEmotion");
  const faceExhausted = quotaExhausted(plan, "faceEmotion");
  const voiceExhausted = quotaExhausted(plan, "voiceEmotion");
  return (
    <MobileShell>
      <AppTopBar title="宠物情绪识别" showBack backHref="/" rightSlot={<QuotaBadge><span className="flex flex-col text-center"><span>面 {quotaText(plan, "faceEmotion", "")}</span><span>声 {quotaText(plan, "voiceEmotion", "")}</span></span></QuotaBadge>} />
      <main className="space-y-4 px-4 pb-4">
        <section className="rounded-[1.2rem] bg-gradient-to-br from-[#eef0ff] via-[#f7f3ff] to-[#fff2f4] p-5"><p className="text-[10px] font-bold text-[#746bd5]">读懂TA的小情绪</p><h1 className="mt-1 text-[23px] font-extrabold">看表情，也听声音</h1><p className="mt-2 text-[10px] leading-relaxed text-teal-muted">分别上传宠物正面照片或声音片段，获得情绪状态参考。</p></section>

        <section className="space-y-3">
          <article className="overflow-hidden rounded-[1.1rem] border border-[#e4e6f2] bg-white shadow-[0_7px_20px_rgb(55_76_107/0.05)]"><div className="flex items-start gap-3 p-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eef0ff] text-[#716ddd]"><ScanFace className="h-6 w-6" /></span><div className="min-w-0 flex-1"><h2 className="text-[14px] font-bold">面部情绪识别</h2><p className="mt-1.5 text-[9px] leading-relaxed text-teal-muted">识别放松、警觉、焦虑、愿意互动等状态。</p></div></div>{!faceEnabled ? <Link href="/rights" className="flex items-center justify-center border-t border-[#edf0f4] py-3 text-[10px] font-bold text-primary">解锁后使用</Link> : faceExhausted ? <Link href="/beans" className="flex items-center justify-center border-t border-[#f1e3d5] bg-[#fffaf4] py-3 text-[10px] font-bold text-[#d97b37]">次数已用完，去宠豆中心兑换</Link> : <button type="button" className="flex w-full items-center justify-center gap-1 border-t border-[#edf0f4] py-3 text-[10px] font-bold text-primary"><Camera className="h-4 w-4" />上传宠物照片</button>}</article>

          <article className="overflow-hidden rounded-[1.1rem] border border-[#f0e4eb] bg-white shadow-[0_7px_20px_rgb(55_76_107/0.05)]"><div className="flex items-start gap-3 p-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff0f5] text-[#d46c92]"><Mic className="h-6 w-6" /></span><div className="min-w-0 flex-1"><h2 className="text-[14px] font-bold">声音情绪识别</h2><p className="mt-1.5 text-[9px] leading-relaxed text-teal-muted">分析叫声中的兴奋、紧张、需求和不安信号。</p></div></div>{!voiceEnabled ? <Link href="/rights" className="flex items-center justify-center border-t border-[#edf0f4] py-3 text-[10px] font-bold text-primary">解锁后使用</Link> : voiceExhausted ? <Link href="/beans" className="flex items-center justify-center border-t border-[#f1e3d5] bg-[#fffaf4] py-3 text-[10px] font-bold text-[#d97b37]">次数已用完，去宠豆中心兑换</Link> : <button type="button" className="flex w-full items-center justify-center gap-1 border-t border-[#edf0f4] py-3 text-[10px] font-bold text-[#c35f84]"><Upload className="h-4 w-4" />录音或上传音频</button>}</article>
        </section>

        <section className="rounded-[1rem] bg-white p-4"><p className="text-[12px] font-bold">今日识别结果</p><div className="mt-3 flex items-center justify-between rounded-xl bg-[#f4f6ff] p-3"><div><p className="text-[11px] font-bold">心情良好，愿意互动</p><p className="mt-1 text-[8px] text-teal-muted">来自1次面部识别 · 今天10:18</p></div><span className="text-2xl">😊</span></div></section>
      </main>
    </MobileShell>
  );
}
