"use client";

import {
  BellRing,
  BookOpenText,
  CheckCircle2,
  ChevronRight,
  FileHeart,
  Gift,
  HeartPulse,
  Lightbulb,
  LockKeyhole,
  MessageCircleMore,
  ScanLine,
  TimerReset,
  Volume2,
  Watch,
} from "lucide-react";
import Link from "next/link";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { useAiPlan } from "@/state/ai-plan-context";
import { usePets } from "@/state/pets-context";

function DetailItem({ icon: Icon, title, children, tone = "warm" }: { icon: typeof Lightbulb; title: string; children: React.ReactNode; tone?: "warm" | "health" | "emotion" | "device" }) {
  const tones = {
    warm: "bg-[#fff4e7] text-[#dd863f]",
    health: "bg-[#eef8f4] text-[#38977e]",
    emotion: "bg-[#fff0f2] text-[#d16d83]",
    device: "bg-[#f2f1f7] text-[#7f7898]",
  };
  return (
    <div className="flex items-start gap-3 border-b border-[#eee9e4] py-3.5 last:border-0">
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}><Icon className="h-4 w-4" /></span>
      <div className="min-w-0 flex-1"><h3 className="text-[11px] font-bold text-primary-deep">{title}</h3><div className="mt-1.5 text-[9px] leading-[1.75] text-[#687486]">{children}</div></div>
    </div>
  );
}

function ReportBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[1.05rem] border border-[#e8e1da] bg-white px-4 py-3.5 shadow-[0_7px_20px_rgb(74_57_43/0.045)]">
      <div className="border-b border-[#eee9e4] pb-3"><h2 className="text-[14px] font-bold text-primary-deep">{title}</h2></div>
      {children}
    </section>
  );
}

export default function ReportPage() {
  const { plan } = useAiPlan();
  const { pets, selectedPetId } = usePets();
  const pet = selectedPetId === "all" ? pets[0] : pets.find((item) => item.id === selectedPetId) ?? pets[0];
  const lifecycleEnabled = plan === "lifecycle";

  return (
    <MobileShell>
      <AppTopBar title="宠物综合日报" showBack backHref="/" />
      <main className="space-y-3 px-4 pb-4">
        <section className="relative overflow-hidden rounded-[1.2rem] bg-gradient-to-r from-[#f0a15e] to-[#ea846d] p-4 text-white shadow-[0_12px_28px_rgb(218_127_79/0.2)]">
          <div>
            <div className="min-w-0"><p className="text-[10px] font-semibold text-white/78">今日贴士</p><h1 className="mt-1 text-[19px] font-extrabold">换毛期记得增加梳毛频率</h1><p className="mt-2 text-[10px] leading-relaxed text-white/86">每天梳理一次，重点检查耳后、腋下和尾部，发现打结时不要直接拉扯。</p></div>
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-white/15 px-3 py-2 text-[9px]"><CheckCircle2 className="h-3.5 w-3.5" />上次更新：8月11日 16:40</div>
        </section>

        <Link href="/rights" className="flex items-center gap-3 rounded-[1rem] border border-[#f1dcc9] bg-[#fff8f0] px-3.5 py-3 shadow-[0_6px_18px_rgb(191_117_58/0.05)] transition-colors hover:bg-[#fff3e5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e89152]">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ffead2] text-[#df8240]"><Gift className="h-4 w-4" /></span>
          <span className="min-w-0 flex-1"><strong className="block text-[11px] text-primary-deep">解锁更多福利</strong><span className="mt-0.5 block text-[9px] text-[#8c7968]">查看5元、10元和15元权益包</span></span>
          <ChevronRight className="h-4 w-4 shrink-0 text-[#cf9b70]" />
        </Link>

        <ReportBox title="今日养护">
          <DetailItem icon={BookOpenText} title="今日小知识">
            金毛犬在换毛期需要增加梳毛频率。建议每天梳理一次，重点检查耳后、腋下和尾部，发现打结时不要直接拉扯。
          </DetailItem>
          <DetailItem icon={MessageCircleMore} title="最近问过">
            <p className="font-semibold text-[#4f5b6c]">“最近掉毛变多正常吗？”</p>
            <p className="mt-1">季节性掉毛较常见；如果同时出现局部秃斑、皮肤发红或频繁抓挠，应进行皮肤识别或咨询医生。</p>
          </DetailItem>
          <DetailItem icon={Lightbulb} title="个性化养护建议">
            今天建议为{pet?.name ?? "宠物"}梳毛一次并检查耳道；晚间散步控制在25分钟左右，外出前准备饮水。
          </DetailItem>
        </ReportBox>

        <ReportBox title="健康报告">
          <DetailItem icon={FileHeart} title="今日健康总结" tone="health">
            近期食欲、饮水和精神状态平稳，今日未发现需要立即就医的明显异常。建议继续观察耳道清洁情况。
          </DetailItem>
          <DetailItem icon={ScanLine} title="健康识别结果" tone="health">
            今天09:32完成1次耳道识别：未发现明显红肿，少量分泌物，建议保持耳道干燥并于3天后复查。
          </DetailItem>
          <DetailItem icon={HeartPulse} title="智能问诊记录" tone="health">
            最近咨询“总是甩头是否为耳朵不舒服”。AI建议先观察异味、红肿和分泌物；若持续甩头或触碰疼痛，请及时就医。
          </DetailItem>
          <DetailItem icon={BellRing} title="疫苗、驱虫与体检提醒" tone="health">
            距离下一次体外驱虫还有12天；犬四联疫苗暂未到期；年度体检建议在10月前完成。
          </DetailItem>
        </ReportBox>

        <ReportBox title="情绪与设备总结">
          <DetailItem icon={HeartPulse} title="今日情绪" tone="emotion">
            面部和声音记录显示：今天整体心情良好，放松且愿意互动。下午短暂出现警觉状态，持续约6分钟。
          </DetailItem>
          <DetailItem icon={Volume2} title="声音与吠叫记录" tone="emotion">
            今日检测到持续吠叫1次，发生于14:26，持续约2分钟；未出现高频异常叫声。
          </DetailItem>
          <DetailItem icon={Watch} title="智能设备使用" tone="device">
            智屏安抚音乐今日调用2次，共播放18分钟；最近一次调用时间为14:28。
          </DetailItem>
        </ReportBox>

        <section className={`rounded-[1.05rem] border px-4 py-3.5 ${lifecycleEnabled ? "border-[#e8e1da] bg-white" : "border-[#e4e2df] bg-[#f3f2f0]"}`}>
          <div className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff1df] text-[#d98a3e]"><TimerReset className="h-4 w-4" /></span><div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-2"><h2 className="text-[13px] font-bold">生命周期养护计划</h2>{!lifecycleEnabled ? <span className="flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[8px] font-bold text-[#8c8a86]"><LockKeyhole className="h-2.5 w-2.5" />15元全周期卡</span> : null}</div>{lifecycleEnabled ? <p className="mt-1.5 text-[9px] leading-[1.7] text-[#747b84]">8月计划：完成体重观察、皮毛护理、驱虫和运动安排，并在月底复盘。</p> : null}</div></div>
        </section>
      </main>
    </MobileShell>
  );
}
