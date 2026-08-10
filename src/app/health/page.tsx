"use client";

import Link from "next/link";
import { Camera, ChevronRight, ClipboardPlus, Stethoscope, Syringe, FileHeart, LockKeyhole } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { PlanSwitcher } from "@/components/ai/PlanSwitcher";
import { useAiPlan } from "@/state/ai-plan-context";

export default function HealthPage() {
  const { plan } = useAiPlan();
  const unlocked = ["health", "science", "lifecycle"].includes(plan);
  return (
    <MobileShell>
      <AppTopBar title="AI健康" showBack backHref="/" rightSlot={<PlanSwitcher compact />} />
      <main className="space-y-4 px-4">
        <section className="pdf-glow relative overflow-hidden rounded-[1.25rem] p-5 shadow-[0_10px_28px_rgb(65_96_138/0.08)]">
          <p className="text-[10px] font-bold text-primary">AI宠物医生</p><h2 className="mt-1 text-[23px] font-extrabold">先把情况理清楚</h2><p className="mt-2 max-w-[78%] text-[11px] leading-relaxed text-teal-muted">描述症状或上传照片，快速获得健康分析和就医参考。</p><Link href={unlocked ? "/health/consult" : "/rights"} className="pdf-blue-button mt-4 px-5">{unlocked ? "开始问诊" : "解锁健康问诊"}</Link>
          <span className="absolute right-5 top-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/85 text-primary shadow-sm"><Stethoscope className="h-8 w-8" /></span>
        </section>

        <div className="rounded-[1rem] bg-[#fff7e8] px-4 py-3 text-[10px] leading-relaxed text-[#9a6c32]">健康识别结果仅供养宠参考，不代替专业兽医诊断；紧急情况请及时就医。</div>

        <section className="space-y-2.5">
          {[
            { title: "AI智能问诊", desc: "通过问答梳理宠物健康问题", icon: ClipboardPlus, href: "/health/consult", enabled: unlocked },
            { title: "健康图像识别", desc: "皮肤、口腔、耳道、眼睛及排泄物", icon: Camera, href: unlocked ? "/health/consult" : "/rights", enabled: unlocked },
            { title: "疫苗、驱虫及体检提醒", desc: "根据档案自动生成到期提醒", icon: Syringe, href: unlocked ? "/report" : "/rights", enabled: unlocked },
            { title: "宠物健康报告", desc: "汇总问诊、识别和健康记录", icon: FileHeart, href: unlocked ? "/report" : "/rights", enabled: unlocked },
          ].map(({ title, desc, icon: Icon, href, enabled }) => <Link key={title} href={href} className="pdf-card flex items-center gap-3 p-3.5"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf4ff] text-primary"><Icon className="h-5 w-5" /></span><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><p className="text-[13px] font-bold">{title}</p>{!enabled ? <LockKeyhole className="h-3 w-3 text-[#a2abb7]" /> : null}</div><p className="mt-1 truncate text-[10px] text-teal-muted">{desc}</p></div><ChevronRight className="h-4 w-4 text-[#aab3c0]" /></Link>)}
        </section>
      </main>
    </MobileShell>
  );
}
