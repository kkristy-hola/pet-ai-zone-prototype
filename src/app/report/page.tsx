"use client";

import Link from "next/link";
import { CheckCircle2, ChevronRight, FileText, HeartPulse, Lightbulb, LockKeyhole, MessageCircleHeart, PawPrint, Sparkles, TimerReset, TrendingUp, Watch } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { PlanSwitcher } from "@/components/ai/PlanSwitcher";
import { useAiPlan, type AiPlan } from "@/state/ai-plan-context";
import { usePets } from "@/state/pets-context";

type Group = "base" | "daily" | "health" | "emotion" | "hardware" | "lifecycle" | "trend";

const access: Record<AiPlan, Group[]> = {
  free: ["base"],
  daily: ["base", "daily"],
  health: ["base", "health"],
  emotion: ["base", "emotion", "hardware"],
  science: ["base", "daily", "health", "emotion"],
  lifecycle: ["base", "daily", "health", "emotion", "hardware", "lifecycle", "trend"],
};

const modules = [
  { group: "base" as Group, title: "宠物档案概览", desc: "金毛犬 · 1岁2个月 · 弟弟", meta: "档案完整度 86%", icon: PawPrint, tone: "bg-[#eef5ff] text-[#397be6]" },
  { group: "daily" as Group, title: "今日养护建议", desc: "天气偏热，建议分时段补水；晚间散步约25分钟。", meta: "根据档案与问答记录生成", icon: Lightbulb, tone: "bg-[#fff4e6] text-[#e58b35]" },
  { group: "daily" as Group, title: "知识问答摘要", desc: "本月已完成 6 次养宠问答，常见主题为饮食与行为。", meta: "最近更新：今天 09:05", icon: MessageCircleHeart, tone: "bg-[#f2edff] text-[#8064c5]" },
  { group: "health" as Group, title: "健康状态分析", desc: "近期食欲和精神状态平稳，未发现明显异常。", meta: "包含问诊、图像识别和提醒记录", icon: HeartPulse, tone: "bg-[#e9f8f4] text-[#32a68b]" },
  { group: "health" as Group, title: "宠物健康报告", desc: "汇总2条健康记录，并生成本周观察建议。", meta: "健康卡每月1份 · 10元包每月2份", icon: FileText, tone: "bg-[#eaf4ff] text-[#397be6]" },
  { group: "emotion" as Group, title: "情绪状态解读", desc: "放松、愿意互动；傍晚吠叫次数略有增加。", meta: "来自面部、声音及吠叫识别", icon: Sparkles, tone: "bg-[#fff0f4] text-[#d66c8b]" },
  { group: "hardware" as Group, title: "智能硬件陪伴记录", desc: "记录长时间吠叫提醒及智屏安抚联动。", meta: "需要已绑定智能硬件", icon: Watch, tone: "bg-[#edf3ff] text-[#587bd4]" },
  { group: "lifecycle" as Group, title: "生命周期养护计划", desc: "根据年龄、品种、提醒与分析结果生成本月计划。", meta: "15元全周期卡 · 每月1份", icon: TimerReset, tone: "bg-[#fff5df] text-[#d5902d]" },
  { group: "trend" as Group, title: "长期健康及情绪趋势", desc: "连续记录后查看健康、情绪和陪伴变化。", meta: "当前已连续记录 26 天", icon: TrendingUp, tone: "bg-[#e9f6f2] text-[#338f7b]" },
];

export default function ReportPage() {
  const { plan, labels } = useAiPlan();
  const { pets, selectedPetId } = usePets();
  const pet = selectedPetId === "all" ? pets[0] : pets.find((item) => item.id === selectedPetId) ?? pets[0];
  const unlocked = access[plan];
  return (
    <MobileShell>
      <AppTopBar title="宠物综合日报" rightSlot={<PlanSwitcher compact />} />
      <main className="space-y-3 px-4">
        <section className="relative overflow-hidden rounded-[1.2rem] bg-gradient-to-r from-[#6da8ff] to-[#4c83ee] p-4 text-white shadow-[0_12px_28px_rgb(76_131_238/0.22)]">
          <div className="flex items-start justify-between"><div><p className="text-[10px] font-semibold text-white/75">8月10日 · 每日更新</p><h2 className="mt-1 text-[22px] font-extrabold">{pet?.name ?? "宠物"}今日状态平稳</h2><p className="mt-2 text-[10px] text-white/82">根据档案和新增记录自动更新各板块</p></div><div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border-[6px] border-white/25 bg-white/12"><span className="text-[22px] font-extrabold">82</span><span className="text-[8px]">今日状态</span></div></div>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/14 px-3 py-2 text-[9px]"><CheckCircle2 className="h-3.5 w-3.5"/>09:32 新增健康识别记录，日报已更新</div>
        </section>

        <div className="flex items-center justify-between px-1 py-1"><div><p className="text-[10px] text-teal-muted">当前演示档位</p><p className="mt-0.5 text-[13px] font-bold text-primary-deep">{labels[plan]}</p></div><Link href="/rights" className="rounded-full bg-[#edf4ff] px-3 py-2 text-[9px] font-bold text-primary">查看套餐区别</Link></div>

        <section className="space-y-2.5">
          {modules.map(({ group, title, desc, meta, icon: Icon, tone }) => {
            const isUnlocked = unlocked.includes(group);
            return (
              <Link key={title} href={isUnlocked ? group === "health" ? "/health" : group === "daily" ? "/assistant" : "/report" : "/rights"} className={`relative flex min-h-[92px] items-start gap-3 overflow-hidden rounded-[1.1rem] border p-3.5 ${isUnlocked ? "border-[#e3e9f2] bg-white shadow-[0_7px_20px_rgb(54_77_109/0.055)]" : "border-[#e6e8ed] bg-[#f0f2f6]"}`}>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${isUnlocked ? tone : "bg-[#e5e8ed] text-[#9aa3ae]"}`}><Icon className="h-5 w-5"/></span>
                <div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-2"><p className={`text-[12px] font-bold ${isUnlocked ? "text-primary-deep" : "text-[#707987]"}`}>{title}</p>{!isUnlocked ? <span className="flex items-center gap-1 rounded-full bg-white/72 px-2 py-1 text-[8px] font-bold text-[#929ba7]"><LockKeyhole className="h-2.5 w-2.5"/>待解锁</span> : null}</div><p className={`mt-1.5 text-[10px] leading-relaxed ${isUnlocked ? "text-[#566477]" : "text-[#929ba7]"}`}>{desc}</p><p className="mt-1 text-[8px] text-[#9ba5b2]">{meta}</p></div><ChevronRight className="mt-8 h-4 w-4 shrink-0 text-[#aab2bd]"/>
                {!isUnlocked ? <span className="pointer-events-none absolute inset-0 bg-white/12 backdrop-blur-[1.5px]" /> : null}
              </Link>
            );
          })}
        </section>
        {plan !== "lifecycle" ? <Link href="/rights" className="flex items-center justify-between rounded-[1.1rem] bg-gradient-to-r from-[#fff0da] to-[#ffe0c1] p-4 text-[#7d4d20]"><div><p className="text-[10px]">解锁更多日报板块</p><p className="mt-1 text-[12px] font-bold">从日常建议到全周期养护</p></div><span className="text-[10px] font-bold">升级套餐 →</span></Link> : null}
      </main>
    </MobileShell>
  );
}
