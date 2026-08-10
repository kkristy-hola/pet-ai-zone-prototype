"use client";

import { Check, Crown } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { useAiPlan, type AiPlan } from "@/state/ai-plan-context";

const plans: { id: AiPlan; name: string; price: string; tag: string; items: string[] }[] = [
  { id: "daily", name: "萌宠日常卡", price: "5元/月", tag: "知识与日常", items: ["进阶养宠知识库", "养宠问答20次/月", "个性化养护建议1份/月"] },
  { id: "health", name: "萌宠健康卡", price: "5元/月", tag: "健康识别", items: ["AI智能问诊2次/月", "健康图像识别5次/月", "宠物健康报告1份/月"] },
  { id: "emotion", name: "萌宠情绪卡", price: "5元/月", tag: "情绪陪伴", items: ["面部与声音情绪识别", "长时间吠叫提醒", "智能硬件安抚联动"] },
  { id: "science", name: "科学养宠卡", price: "10元/月", tag: "推荐主力包", items: ["问答、日常、健康、情绪整合", "通用能力次数提升", "综合日报主要板块解锁"] },
  { id: "lifecycle", name: "萌宠全周期卡", price: "15元/月", tag: "长期陪伴", items: ["养宠问答不限次", "智能硬件陪伴记录", "生命周期计划及长期趋势"] },
];

export default function RightsPage() {
  const { plan, setPlan, labels } = useAiPlan();
  return (
    <MobileShell>
      <AppTopBar title="权益中心" showBack backHref="/profile" />
      <main className="space-y-3 px-4">
        <section className="rounded-[1.15rem] bg-gradient-to-r from-[#537fce] to-[#3a70c9] p-4 text-white"><p className="text-[10px] text-white/75">当前原型演示档位</p><div className="mt-1 flex items-center justify-between"><h2 className="text-[19px] font-extrabold">{labels[plan]}</h2><Crown className="h-7 w-7 text-[#ffe29a]"/></div><p className="mt-2 text-[9px] text-white/78">点击下方套餐可立即切换，查看日报模块和功能入口的解锁变化。</p></section>
        <button onClick={() => setPlan("free")} className={`w-full rounded-[1rem] border p-3 text-left ${plan === "free" ? "border-primary bg-[#eef5ff]" : "border-[#e3e8f0] bg-white"}`}><div className="flex items-center justify-between"><p className="text-[13px] font-bold">免费用户</p>{plan === "free" ? <Check className="h-4 w-4 text-primary"/> : null}</div><p className="mt-1 text-[9px] text-teal-muted">档案概览、档案提示和基础知识库</p></button>
        {plans.map((item) => <article key={item.id} className={`rounded-[1.15rem] border p-4 ${plan === item.id ? "border-primary bg-[#f2f7ff] shadow-[0_8px_24px_rgb(52_120_246/0.1)]" : item.id === "science" ? "border-[#a9c7fa] bg-white" : "border-[#e3e8f0] bg-white"}`}><div className="flex items-start justify-between"><div><div className="flex items-center gap-2"><span className="text-[9px] font-bold text-primary">{item.tag}</span>{item.id === "science" ? <span className="rounded-full bg-[#fff0d4] px-2 py-0.5 text-[8px] font-bold text-[#b36d1d]">推荐</span> : null}</div><h3 className="mt-1 text-[16px] font-extrabold">{item.name}</h3></div><strong className="text-[14px] text-primary">{item.price}</strong></div><ul className="mt-3 space-y-1.5 border-t border-dashed border-[#e2e7ef] pt-3">{item.items.map((text) => <li key={text} className="flex items-start gap-2 text-[10px] text-[#5b687a]"><Check className="mt-0.5 h-3 w-3 shrink-0 text-[#42a78f]"/>{text}</li>)}</ul><button onClick={() => setPlan(item.id)} className={`mt-3 w-full rounded-full py-2.5 text-[10px] font-bold ${plan === item.id ? "bg-[#dfeaff] text-primary" : "bg-primary text-white"}`}>{plan === item.id ? "当前演示档位" : "切换到该档位"}</button></article>)}
      </main>
    </MobileShell>
  );
}
