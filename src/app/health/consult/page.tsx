"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Send, ImagePlus, Copy, ThumbsUp, ThumbsDown, ScanLine, X } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { QuotaBadge } from "@/components/ai/QuotaBadge";
import { capabilityEnabled, quotaExhausted, quotaText } from "@/data/ai-entitlements";
import { useAiPlan } from "@/state/ai-plan-context";

const prompts = ["体重下降，不吃不喝，喜欢躲着", "最近频繁尿尿，担心泌尿问题", "总是甩头，怀疑耳朵不舒服"];

export default function HealthConsultPage() {
  const { plan } = useAiPlan();
  const [question, setQuestion] = useState("体重下降，不吃不喝，喜欢躲着，眼睛有点凹陷");
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [showTools, setShowTools] = useState(false);
  const enabled = capabilityEnabled(plan, "consult");
  const exhausted = quotaExhausted(plan, "consult");

  function send(text = draft) {
    if (!enabled || exhausted || !text.trim()) return;
    setQuestion(text.trim()); setDraft(""); setLoading(true);
    window.setTimeout(() => setLoading(false), 700);
  }

  return (
    <MobileShell withBottomNav={false}>
      <div className="pdf-glow relative flex min-h-full flex-col">
        <AppTopBar title="智能问诊" showBack backHref="/" rightSlot={<QuotaBadge href={exhausted ? "/beans" : undefined}>{exhausted ? "宠豆兑换" : quotaText(plan, "consult")}</QuotaBadge>} />
        <main className="flex-1 px-4 pb-24">
          <section className="relative min-h-[135px] py-3 pr-[108px]"><p className="text-[26px] font-extrabold">HI，您好</p><p className="mt-1 text-[12px] font-bold">我是您的AI宠物医生</p><p className="mt-2 text-[10px] leading-relaxed text-teal-muted">请问今天有什么可以帮助您的？也可以上传图片辅助说明。</p><span className="absolute right-3 top-4 flex h-20 w-20 items-center justify-center rounded-full bg-white text-primary shadow-sm"><span className="text-4xl">🐱</span></span></section>
          <section className="rounded-[1.15rem] bg-white/72 p-3 shadow-sm backdrop-blur"><div className="mb-2 flex items-center justify-between"><p className="text-[10px] text-teal-muted">您可以这样问我</p><button className="text-[9px] text-[#8492a5]">换一换</button></div>{prompts.map((item) => <button key={item} type="button" onClick={() => send(item)} className="flex w-full items-center justify-between border-t border-[#eef1f6] py-3 text-left text-[11px] font-medium"><span className="max-w-[78%]">“{item}”</span><span className="rounded-full bg-[#eaf4ff] px-2.5 py-1 text-[9px] font-bold text-primary">去提问</span></button>)}</section>
          <div className="mt-4 space-y-3">
            <div className="ml-auto max-w-[86%] rounded-[1rem_1rem_.25rem_1rem] bg-gradient-to-r from-[#bcecff] to-[#d8c6ff] px-4 py-3 text-[12px] leading-relaxed">{question}</div>
            {loading ? <div className="w-fit rounded-[1rem] bg-white px-4 py-3 text-[11px] text-teal-muted shadow-sm">正在分析问题…</div> : <section className="pdf-card p-4"><p className="text-[12px] leading-[1.8] text-[#3e4b5d]">宠物频繁呕吐可能是消化系统炎症、食物不耐受、异物摄入或寄生虫感染等多种原因引起的。结合体重下降、食欲下降和精神躲避，建议尽快联系宠物医院进一步检查。</p><div className="mt-3 rounded-xl bg-[#fff7e8] p-3"><p className="text-[10px] font-bold text-[#a26824]">建议优先处理</p><p className="mt-1 text-[10px] leading-relaxed text-[#7f684e]">记录呕吐次数和形态，暂缓零食，保持饮水；若持续呕吐或精神明显变差，请立即就医。</p></div><p className="mt-3 text-[8px] text-[#a1a9b4]">本回答由AI生成，仅供健康参考</p><div className="mt-3 flex justify-end gap-3 text-[#8793a3]"><Copy className="h-3.5 w-3.5"/><ThumbsDown className="h-3.5 w-3.5"/><ThumbsUp className="h-3.5 w-3.5"/></div></section>}
          </div>
        </main>
        {showTools ? <section className="absolute inset-x-3 bottom-[4.4rem] rounded-[1rem] bg-white p-3 shadow-[0_10px_32px_rgb(55_73_101/0.18)]"><div className="mb-2 flex items-center justify-between"><p className="text-[10px] font-bold">选择健康识别类型</p><button type="button" onClick={() => setShowTools(false)} className="text-[#8a95a4]" aria-label="关闭识别类型"><X className="h-4 w-4" /></button></div><div className="grid grid-cols-3 gap-2">{["皮肤","口腔","耳道","眼睛","排泄物","呕吐物"].map((label) => <Link key={label} href="/health/recognition" className="flex flex-col items-center gap-1.5 rounded-xl bg-[#f4f7fb] px-2 py-3 text-[9px] font-bold"><ScanLine className="h-4 w-4 text-primary" />{label}</Link>)}</div></section> : null}
        {!enabled ? <Link href="/rights" className="absolute inset-x-3 bottom-3 flex min-h-[3rem] items-center justify-center rounded-full bg-[#3478f6] text-[11px] font-bold text-white shadow-[0_8px_28px_rgb(58_78_110/0.16)]">解锁智能问诊</Link> : exhausted ? <Link href="/beans" className="absolute inset-x-3 bottom-3 flex min-h-[3rem] items-center justify-center rounded-full bg-[#fff0df] text-[11px] font-bold text-[#d97b37] shadow-[0_8px_28px_rgb(58_78_110/0.12)]">次数已用完，去宠豆中心兑换</Link> : <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-full bg-white p-2 shadow-[0_8px_28px_rgb(58_78_110/0.16)]"><button type="button" onClick={() => setShowTools((value) => !value)} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f1f3f7] text-[#6c7889]" aria-label={showTools ? "关闭功能" : "添加功能"}>{showTools ? <X className="h-4 w-4"/> : <Plus className="h-4 w-4"/>}</button><button type="button" className="text-[#8a95a4]" aria-label="上传照片"><ImagePlus className="h-4 w-4"/></button><input value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") send(); }} placeholder="输入宠物遇到的问题" className="min-w-0 flex-1 border-0 bg-transparent text-[11px] outline-none"/><button type="button" onClick={() => send()} className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#ffae8c] to-[#df87d0] text-white" aria-label="发送"><Send className="h-4 w-4"/></button></div>}
      </div>
    </MobileShell>
  );
}
