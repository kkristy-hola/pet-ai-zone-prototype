"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Plus, Send, Volume2, Sparkles } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { QuotaBadge } from "@/components/ai/QuotaBadge";
import { capabilityEnabled, quotaExhausted, quotaText } from "@/data/ai-entitlements";
import { useAiPlan } from "@/state/ai-plan-context";
import { usePets } from "@/state/pets-context";

const prompts = ["它今天为什么不理我？", "最近一直叫是什么意思？", "陪它玩什么比较好？"];

export default function AssistantChatPage() {
  const { plan } = useAiPlan();
  const { pets, selectedPetId } = usePets();
  const pet = selectedPetId === "all" ? pets[0] : pets.find((item) => item.id === selectedPetId) ?? pets[0];
  const [question, setQuestion] = useState("今天一直趴着，是不是不开心？");
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const enabled = capabilityEnabled(plan, "chat");
  const exhausted = quotaExhausted(plan, "chat");

  function send(text = draft) {
    if (!enabled || exhausted || !text.trim()) return;
    setQuestion(text.trim());
    setDraft("");
    setLoading(true);
    window.setTimeout(() => setLoading(false), 650);
  }

  return (
    <MobileShell withBottomNav={false}>
      <div className="pdf-glow relative flex min-h-full flex-col">
        <AppTopBar title={`和${pet?.name ?? "TA"}聊聊`} showBack backHref="/" rightSlot={<QuotaBadge href={exhausted ? "/beans" : undefined}>{exhausted ? "宠豆兑换" : quotaText(plan, "chat")}</QuotaBadge>} />
        <main className="flex-1 px-4 pb-24">
          <section className="flex items-center gap-3 py-2">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-white shadow-sm"><Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt="宠物头像" fill className="object-cover" /></div>
            <div><p className="text-[10px] font-bold text-primary">萌宠AI伙伴</p><h2 className="mt-1 text-[18px] font-extrabold">HI，今天想聊什么？</h2><p className="mt-1 text-[10px] text-teal-muted">我会替{pet?.name ?? "TA"}回应，也会给你养宠建议</p></div>
          </section>

          <div className="mt-2 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
            {prompts.map((item) => <button key={item} type="button" onClick={() => send(item)} className="shrink-0 rounded-full border border-[#dfe8f5] bg-white px-3 py-2 text-[10px] text-[#53657b]">{item}</button>)}
          </div>

          <div className="mt-4 space-y-3">
            <div className="ml-auto max-w-[84%] rounded-[1.1rem_1.1rem_.25rem_1.1rem] bg-gradient-to-r from-[#bfeaff] to-[#d7c8ff] px-4 py-3 text-[12px] leading-relaxed text-[#263345]">{question}</div>
            {loading ? <div className="w-fit rounded-[1.1rem_1.1rem_1.1rem_.25rem] bg-white px-4 py-3 text-[12px] text-teal-muted shadow-sm">正在想怎么告诉你…</div> : (
              <div className="space-y-2.5">
                <section className="pdf-card p-4">
                  <div className="flex items-start gap-3"><span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full"><Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt="宠物头像" fill className="object-cover" /></span><div><div className="flex items-center gap-1.5"><p className="text-[10px] font-bold text-[#7f69c2]">{pet?.name ?? "TA"}的回应</p><Volume2 className="h-3 w-3 text-[#9c8bd0]" /></div><p className="mt-2 text-[12px] leading-[1.75] text-[#3f4b5b]">“我可能只是有点累啦，想安静趴一会儿。你坐在我旁边，我就很安心。”</p></div></div>
                </section>
                <section className="rounded-[1.15rem] border border-[#dcefe9] bg-[#f3fbf8] p-4">
                  <div className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#3ba58c]"><Sparkles className="h-4 w-4" /></span><div><p className="text-[10px] font-bold text-[#2f947c]">AI养宠建议</p><p className="mt-2 text-[12px] leading-[1.75] text-[#3f4b5b]">短暂安静通常不用担心。留意食欲、饮水和精神状态；如果持续一天以上或伴随呕吐、腹泻，建议进入智能问诊进一步确认。</p></div></div>
                </section>
              </div>
            )}
          </div>
        </main>

        {!enabled ? <Link href="/rights" className="absolute inset-x-3 bottom-3 flex min-h-[3rem] items-center justify-center rounded-full bg-[#3478f6] text-[11px] font-bold text-white shadow-[0_8px_28px_rgb(58_78_110/0.16)]">解锁宠物聊天</Link> : exhausted ? <Link href="/beans" className="absolute inset-x-3 bottom-3 flex min-h-[3rem] items-center justify-center rounded-full bg-[#fff0df] text-[11px] font-bold text-[#d97b37] shadow-[0_8px_28px_rgb(58_78_110/0.12)]">次数已用完，去宠豆中心兑换</Link> : <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-full bg-white p-2 shadow-[0_8px_28px_rgb(58_78_110/0.16)]">
          <button type="button" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f1f3f7] text-[#667487]" aria-label="添加内容"><Plus className="h-4 w-4" /></button>
          <input value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") send(); }} placeholder="输入想对宠物说的话" className="min-w-0 flex-1 border-0 bg-transparent text-[11px] outline-none placeholder:text-[#a4adba]" />
          <button type="button" onClick={() => send()} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ffad89] to-[#df8cd7] text-white" aria-label="发送"><Send className="h-4 w-4" /></button>
        </div>}
      </div>
    </MobileShell>
  );
}
