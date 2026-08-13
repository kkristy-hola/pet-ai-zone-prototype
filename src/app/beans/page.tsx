"use client";

import { useState } from "react";
import {
  CalendarCheck2,
  Check,
  ChevronRight,
  CircleHelp,
  Coins,
  FileText,
  Gift,
  HeartPulse,
  History,
  ScanLine,
  Sparkles,
} from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";

const signDays = [
  { day: "第1天", reward: "+1", done: true },
  { day: "第2天", reward: "+1", done: true },
  { day: "第3天", reward: "+2", done: true },
  { day: "第4天", reward: "+1", done: true },
  { day: "第5天", reward: "+1", done: false },
  { day: "第6天", reward: "+1", done: false },
  { day: "第7天", reward: "权益", done: false },
];

const exchangeItems = [
  { name: "AI健康识别", desc: "皮肤、耳道等六类图片识别", cost: 2, icon: ScanLine, tone: "bg-[#fff1df] text-[#df8438]" },
  { name: "情绪识别", desc: "面部或声音状态解读1次", cost: 2, icon: HeartPulse, tone: "bg-[#fff0e9] text-[#e1735e]" },
  { name: "AI智能问诊", desc: "获得1次健康参考建议", cost: 10, icon: CircleHelp, tone: "bg-[#eaf6f3] text-[#438f7b]" },
  { name: "宠物综合报告", desc: "生成1份宠物综合报告", cost: 10, icon: FileText, tone: "bg-[#f2edff] text-[#8269c2]" },
];

export default function BeansPage() {
  const [balance, setBalance] = useState(28);
  const [signed, setSigned] = useState(false);
  const [notice, setNotice] = useState("再签到3天，可领取随机AI权益");

  function signIn() {
    if (signed) return;
    setBalance((value) => value + 1);
    setSigned(true);
    setNotice("签到成功，已获得1宠豆");
  }

  function exchange(name: string, cost: number) {
    if (balance < cost) {
      setNotice("宠豆不足，继续签到即可积累");
      return;
    }
    setBalance((value) => value - cost);
    setNotice(`已兑换${name}1次，可前往对应功能使用`);
  }

  return (
    <MobileShell>
      <div className="min-h-full bg-gradient-to-b from-[#fff0cf] via-[#f7f8fb] to-[#f4f6fb] pb-6">
        <AppTopBar title="宠豆中心" showBack backHref="/" />

        <main className="space-y-4 px-4">
          <section className="relative overflow-hidden rounded-[1.2rem] border border-[#edc58c] bg-[linear-gradient(135deg,#f4be6c_0%,#ee9952_100%)] p-4 text-[#71371d] shadow-[0_12px_26px_rgb(193_112_48/0.18)]">
            <div className="relative z-10 flex items-start justify-between">
              <div>
                <p className="text-[9px] font-bold text-[#8d4a27]">我的宠豆</p>
                <div className="mt-1 flex items-end gap-1.5">
                  <strong className="text-[30px] font-black leading-none">{balance}</strong>
                  <span className="pb-0.5 text-[10px] font-bold">宠豆</span>
                </div>
                <p className="mt-2 text-[9px] text-[#884b2b]">签到得宠豆，兑换更多AI权益</p>
              </div>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/45 text-[#bc672c]">
                <Coins className="h-6 w-6" strokeWidth={1.9} />
              </span>
            </div>
            <span className="absolute -bottom-10 -right-5 h-28 w-28 rounded-full bg-white/14" />
            <Sparkles className="absolute bottom-4 right-[72px] h-4 w-4 text-[#fff0bb]" />
          </section>

          <section className="rounded-[1.15rem] border border-[#eee2d5] bg-white p-4 shadow-[0_8px_22px_rgb(85_61_41/0.055)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-1.5 text-[13px] font-extrabold text-primary-deep"><CalendarCheck2 className="h-4 w-4 text-[#df8438]" />每日签到</h2>
                <p className="mt-1 text-[9px] text-teal-muted">连续签到，第7天再得随机AI权益</p>
              </div>
              <button type="button" onClick={signIn} disabled={signed} className={`shrink-0 rounded-full px-4 py-2 text-[9px] font-bold transition active:scale-[0.98] ${signed ? "bg-[#f0f2f4] text-[#89929d]" : "bg-[#e88247] text-white shadow-[0_6px_14px_rgb(218_118_56/0.2)]"}`}>
                {signed ? "今日已签到" : "签到 +1"}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-7 gap-1.5">
              {signDays.map((item, index) => {
                const done = item.done || (signed && index === 4);
                const current = !signed && index === 4;
                return (
                  <div key={item.day} className="text-center">
                    <span className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-[8px] font-black ${done ? "bg-[#f5a25e] text-white" : current ? "border border-[#e9904f] bg-[#fff8ef] text-[#dc7c38]" : "bg-[#f2f3f5] text-[#9ba3ad]"}`}>
                      {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : item.reward}
                    </span>
                    <span className="mt-1 block text-[7px] text-[#8c929b]">{item.day}</span>
                  </div>
                );
              })}
            </div>

            <p aria-live="polite" className="mt-3 rounded-xl bg-[#fff7ed] px-3 py-2 text-[9px] font-semibold text-[#a96635]">{notice}</p>
          </section>

          <section>
            <div className="mb-2.5 flex items-end justify-between px-0.5">
              <div><p className="text-[8px] font-bold text-[#d07a3b]">宠豆兑换</p><h2 className="mt-0.5 text-[15px] font-extrabold text-primary-deep">按需兑换AI权益</h2></div>
              <span className="text-[8px] text-[#8b94a0]">套餐次数用完也能兑换</span>
            </div>

            <div className="space-y-2.5">
              {exchangeItems.map(({ name, desc, cost, icon: Icon, tone }) => (
                <article key={name} className="flex items-center gap-3 rounded-[1rem] border border-[#e8e4df] bg-white p-3.5 shadow-[0_6px_18px_rgb(65_73_86/0.045)]">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${tone}`}><Icon className="h-5 w-5" strokeWidth={1.8} /></span>
                  <div className="min-w-0 flex-1"><h3 className="text-[11px] font-bold text-primary-deep">{name}</h3><p className="mt-1 truncate text-[8px] text-teal-muted">{desc}</p></div>
                  <button type="button" onClick={() => exchange(name, cost)} className="flex shrink-0 items-center gap-1 rounded-full bg-[#fff2e3] px-3 py-2 text-[9px] font-extrabold text-[#d97b37] transition active:scale-[0.98]">{cost}<Coins className="h-3 w-3" /></button>
                </article>
              ))}
            </div>
          </section>

          <button type="button" className="flex w-full items-center gap-3 rounded-[1rem] border border-[#e8e4df] bg-white px-3.5 py-3 text-left">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f1f3f6] text-[#738090]"><History className="h-4 w-4" /></span>
            <span className="min-w-0 flex-1"><strong className="block text-[10px] text-primary-deep">宠豆明细</strong><small className="mt-0.5 block text-[8px] text-teal-muted">查看签到、赠送和兑换记录</small></span>
            <ChevronRight className="h-4 w-4 text-[#a9b2be]" />
          </button>

          <div className="flex items-center justify-center gap-1 text-[8px] text-[#99928b]"><Gift className="h-3 w-3" />套餐赠送宠豆按月到账</div>
        </main>
      </div>
    </MobileShell>
  );
}
