"use client";

import Link from "next/link";
import {
  BookOpenText,
  Check,
  CheckCircle2,
  ChevronRight,
  FileHeart,
  HeartPulse,
  LockKeyhole,
  ScanLine,
  Sparkles,
  TimerReset,
  Volume2,
  Watch,
} from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { useAiPlan } from "@/state/ai-plan-context";
import { usePets } from "@/state/pets-context";

type Tone = "care" | "health" | "emotion" | "lifecycle";

const toneStyles: Record<Tone, { icon: string; badge: string }> = {
  care: { icon: "bg-[#fff0df] text-[#dc833e]", badge: "bg-[#fff4e7] text-[#c87535]" },
  health: { icon: "bg-[#eaf7f2] text-[#379179]", badge: "bg-[#eaf7f2] text-[#33846f]" },
  emotion: { icon: "bg-[#fff0f3] text-[#c96680]", badge: "bg-[#fff0f3] text-[#bd6078]" },
  lifecycle: { icon: "bg-[#fff1df] text-[#d8893e]", badge: "bg-[#fff4e7] text-[#c87b37]" },
};

function ReportCard({ title, status, tone, icon: Icon, children }: { title: string; status: string; tone: Tone; icon: typeof Sparkles; children: React.ReactNode }) {
  const styles = toneStyles[tone];
  return (
    <section className="rounded-[1.05rem] border border-[#e8e1da] bg-white p-4 shadow-[0_7px_20px_rgb(74_57_43/0.045)]">
      <div className="flex items-center gap-3 border-b border-[#eee9e4] pb-3">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${styles.icon}`}><Icon className="h-4 w-4" /></span>
        <h2 className="min-w-0 flex-1 text-[14px] font-bold text-primary-deep">{title}</h2>
        <span className={`shrink-0 rounded-full px-2 py-1 text-[8px] font-bold ${styles.badge}`}>{status}</span>
      </div>
      {children}
    </section>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#f0ece8] py-2.5 last:border-0">
      <span className="text-[9px] text-[#7a8492]">{label}</span>
      <strong className="max-w-[68%] text-right text-[10px] text-[#3f4b5a]">{value}</strong>
    </div>
  );
}

function ActionNote({ children, tone = "care" }: { children: React.ReactNode; tone?: Tone }) {
  const backgrounds: Record<Tone, string> = {
    care: "bg-[#fff7ed] text-[#8d653f]",
    health: "bg-[#eff9f5] text-[#4c786b]",
    emotion: "bg-[#fff3f5] text-[#8a5e69]",
    lifecycle: "bg-[#fff7ed] text-[#8d653f]",
  };
  return <div className={`mt-2.5 rounded-xl px-3 py-2.5 text-[9px] leading-relaxed ${backgrounds[tone]}`}>{children}</div>;
}

function LockedReportCard({ title, description, unlockText, icon: Icon }: { title: string; description: string; unlockText: string; icon: typeof Sparkles }) {
  return (
    <Link href="/rights" className="flex items-center gap-3 rounded-[1.05rem] border border-dashed border-[#dcd8d2] bg-[#f5f4f2] p-4 transition active:scale-[0.99]">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#918d87]"><Icon className="h-4.5 w-4.5" /></span>
      <span className="min-w-0 flex-1"><span className="flex items-center gap-1.5"><strong className="text-[12px] text-[#595b60]">{title}</strong><LockKeyhole className="h-3 w-3 text-[#98938c]" /></span><span className="mt-1 block text-[8px] leading-relaxed text-[#888984]">{description}</span><span className="mt-1.5 inline-flex rounded-full bg-white px-2 py-1 text-[8px] font-bold text-[#d17c3c]">{unlockText}</span></span>
      <span className="flex shrink-0 items-center text-[8px] font-bold text-[#85817b]">去开通<ChevronRight className="h-3.5 w-3.5" /></span>
    </Link>
  );
}

export default function ReportPage() {
  const { plan } = useAiPlan();
  const { pets, selectedPetId } = usePets();
  const pet = selectedPetId === "all" ? pets[0] : pets.find((item) => item.id === selectedPetId) ?? pets[0];

  const dailyEnabled = plan === "daily" || plan === "science" || plan === "lifecycle";
  const healthEnabled = plan === "health" || plan === "science" || plan === "lifecycle";
  const emotionEnabled = plan === "emotion" || plan === "science" || plan === "lifecycle";
  const lifecycleEnabled = plan === "lifecycle";

  const reportSections = [
    { label: "日常", enabled: dailyEnabled },
    { label: "健康", enabled: healthEnabled },
    { label: "情绪", enabled: emotionEnabled },
    { label: "全周期", enabled: lifecycleEnabled },
  ];
  const unlockedCount = reportSections.filter((item) => item.enabled).length;

  const planTags = {
    free: "免费用户",
    daily: "日常卡",
    health: "健康卡",
    emotion: "情绪卡",
    science: "科学卡",
    lifecycle: "全周期卡",
  };

  const upgradeGuidance = (() => {
    if (plan === "lifecycle") return { title: "已解锁全部日报板块", detail: "当前套餐已包含日常、健康、情绪及全周期养护。", action: "查看权益" };
    if (plan === "science") return { title: "开通全年守护，解锁全周期养护", detail: "增加生命周期计划与智能硬件陪伴记录。", action: "查看249元年包" };
    if (plan === "free") return { title: "选择需要的9.9元单项月包", detail: "可先从日常、健康或情绪中选择一类体验。", action: "选择单项月包" };
    return { title: "升级19.9元科学养宠卡", detail: "在当前能力上增加更多养宠服务，并提升常用次数。", action: "查看综合月包" };
  })();

  const lockedText = (starterLabel: string) => plan === "free" ? `开通${starterLabel}解锁` : "升级19.9元科学养宠卡解锁";

  return (
    <MobileShell>
      <AppTopBar title="宠物综合日报" showBack backHref="/" rightSlot={<span className="whitespace-nowrap rounded-full bg-[#fff0df] px-2 py-1.5 text-[7px] font-bold text-[#d77b38]">{planTags[plan]}</span>} />
      <main className="space-y-3 px-4 pb-4">
        <section className="relative overflow-hidden rounded-[1.2rem] bg-gradient-to-r from-[#f0a15e] to-[#ea846d] p-4 text-white shadow-[0_12px_28px_rgb(218_127_79/0.2)]">
          <p className="text-[9px] font-semibold text-white/78">今日贴士</p>
          <h1 className="mt-1 text-[18px] font-extrabold">换毛期记得增加梳毛频率</h1>
          <p className="mt-2 text-[9px] leading-relaxed text-white/86">每天梳理一次，重点检查耳后、腋下和尾部。</p>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-white/15 px-3 py-2 text-[8px]"><CheckCircle2 className="h-3.5 w-3.5" />上次更新：8月11日 16:40</div>
        </section>

        <Link href="/rights" className="block rounded-[1.05rem] border border-[#eadbc9] bg-white p-3.5 shadow-[0_6px_18px_rgb(91_65_43/0.045)] transition active:scale-[0.99]">
          <div className="flex items-start justify-between gap-3">
            <div><p className="text-[8px] font-bold text-[#c8793f]">{planTags[plan]} · 已解锁 {unlockedCount}/4 板块</p><h2 className="mt-1 text-[12px] font-extrabold text-primary-deep">{upgradeGuidance.title}</h2><p className="mt-1 text-[8px] leading-relaxed text-[#7f8791]">{upgradeGuidance.detail}</p></div>
            <span className="mt-0.5 flex shrink-0 items-center text-[8px] font-bold text-[#d17b3c]">{upgradeGuidance.action}<ChevronRight className="h-3.5 w-3.5" /></span>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-1.5">
            {reportSections.map((item) => <div key={item.label} className={`rounded-lg border px-1 py-2 text-center ${item.enabled ? "border-[#f1d0ad] bg-[#fff5e9]" : "border-[#e5e3df] bg-[#f5f4f2]"}`}><span className={`mx-auto mb-1 flex h-4 w-4 items-center justify-center rounded-full ${item.enabled ? "bg-[#e78848] text-white" : "bg-[#dedbd6] text-white"}`}>{item.enabled ? <Check className="h-2.5 w-2.5" strokeWidth={3} /> : <LockKeyhole className="h-2.5 w-2.5" />}</span><span className={`block text-[7px] font-bold ${item.enabled ? "text-[#bd6f39]" : "text-[#999690]"}`}>{item.label}</span></div>)}
          </div>
        </Link>

        {dailyEnabled ? (
          <ReportCard title="今日养护" status="3项建议" tone="care" icon={BookOpenText}>
            <MetricRow label="今日知识" value="换毛期建议每天梳毛" />
            <MetricRow label="最近问过" value="最近掉毛变多正常吗？" />
            <ActionNote><b>今日任务：</b>为{pet?.name ?? "爱宠"}梳毛、检查耳道，晚间外出准备饮水。</ActionNote>
          </ReportCard>
        ) : <LockedReportCard title="今日养护" description="查看个性化养护建议、知识和最近问答" unlockText={lockedText("9.9元日常卡")} icon={BookOpenText} />}

        {healthEnabled ? (
          <ReportCard title="健康报告" status="状态良好" tone="health" icon={FileHeart}>
            <MetricRow label="耳道识别" value="未见明显异常" />
            <MetricRow label="智能问诊" value="今日1次" />
            <MetricRow label="体外驱虫" value="12天后" />
            <ActionNote tone="health"><b>建议：</b>保持耳道干燥，3天后再次检查；持续甩头或触碰疼痛时及时就医。</ActionNote>
          </ReportCard>
        ) : <LockedReportCard title="健康报告" description="查看健康识别、问诊记录和到期提醒" unlockText={lockedText("9.9元健康卡")} icon={ScanLine} />}

        {emotionEnabled ? (
          <ReportCard title="情绪与设备" status="心情良好" tone="emotion" icon={HeartPulse}>
            <MetricRow label="面部与声音" value="放松、愿意互动" />
            <MetricRow label="持续吠叫" value="1次 · 约2分钟" />
            <MetricRow label="智屏安抚" value="2次 · 共18分钟" />
            <ActionNote tone="emotion"><b>今日观察：</b>下午短暂警觉约6分钟，其余时间情绪平稳。</ActionNote>
          </ReportCard>
        ) : <LockedReportCard title="情绪与设备" description="查看情绪识别和智能设备使用记录" unlockText={lockedText("9.9元情绪卡")} icon={Volume2} />}

        {lifecycleEnabled ? (
          <ReportCard title="生命周期养护计划" status="8月计划" tone="lifecycle" icon={TimerReset}>
            <MetricRow label="体重观察" value="本周记录1次" />
            <MetricRow label="皮毛护理" value="每周3次" />
            <MetricRow label="驱虫安排" value="12天后" />
            <ActionNote tone="lifecycle"><b>本月重点：</b>完成体重观察、皮毛护理和运动安排，月底进行一次复盘。</ActionNote>
          </ReportCard>
        ) : <LockedReportCard title="生命周期养护计划" description="每月生成体重、护理、驱虫和运动计划" unlockText="开通249元全周期守护年包解锁" icon={Watch} />}
      </main>
    </MobileShell>
  );
}
