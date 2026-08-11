"use client";

import { Check, ChevronRight, Crown, Sparkles } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { useAiPlan, type AiPlan } from "@/state/ai-plan-context";

type MarketPlan = {
  id: AiPlan;
  name: string;
  focus: string;
  price: string;
  period: string;
  items: string[];
  tone: "featured" | "starter" | "annual";
};

const marketPlans: MarketPlan[] = [
  {
    id: "science",
    name: "科学养宠卡",
    focus: "全能主推包",
    price: "19.9元",
    period: "每月",
    tone: "featured",
    items: ["养宠知识问答50次/月", "AI宠物综合报告2次/月", "AI智能问诊2次/月", "AI健康识别15次/月", "宠物面部情绪识别4次/月", "疫苗、驱虫及生命周期养护提醒不限次", "AI表情包生成4次/月", "AI宠物换装4次/月", "宠物用品权益券10元×2张/月", "宠豆赠送20宠豆/月"],
  },
  {
    id: "daily",
    name: "萌宠日常卡",
    focus: "知识与日常",
    price: "9.9元",
    period: "每月",
    tone: "starter",
    items: ["AI宠物综合报告1次/月", "AI表情包生成2次/月", "AI宠物换装2次/月", "宠物用品权益券5元×2张/月", "宠豆赠送10宠豆/月"],
  },
  {
    id: "health",
    name: "萌宠健康卡",
    focus: "识别与健康",
    price: "9.9元",
    period: "每月",
    tone: "starter",
    items: ["AI智能问诊1次/月", "AI健康识别3次/月", "AI宠物健康报告1次/月", "疫苗、驱虫到期提醒不限次", "养宠知识问答10次/月", "宠物用品权益券5元×2张/月", "宠豆赠送10宠豆/月"],
  },
  {
    id: "emotion",
    name: "萌宠情绪卡",
    focus: "情绪与互动",
    price: "9.9元",
    period: "每月",
    tone: "starter",
    items: ["宠物面部情绪识别2次/月", "宠物声音情绪识别2次/月", "宠物吠叫安抚不限次（需硬件）", "AI表情包生成2次/月", "AI宠物换装2次/月", "宠物用品权益券5元×2张/月", "宠豆赠送10宠豆/月"],
  },
  {
    id: "lifecycle",
    name: "萌宠全周期守护年包",
    focus: "全年连续服务",
    price: "249元",
    period: "全年",
    tone: "annual",
    items: ["养宠知识问答不限次", "AI宠物综合报告4次/月", "AI智能问诊4次/月", "AI健康及图像识别30次/月", "疫苗、驱虫及生命周期养护提醒不限次", "宠物面部情绪识别8次/月", "宠物声音情绪识别8次/月", "智屏安抚音乐联动不限次（需硬件）", "生命周期养护计划2次/月", "AI表情包生成8次/月", "AI宠物换装8次/月", "宠物用品权益券10元×3张/月"],
  },
];

const tierStage: Record<AiPlan, number> = {
  free: 0,
  daily: 1,
  health: 1,
  emotion: 1,
  science: 2,
  lifecycle: 3,
};

function SelectButton({ id, current, onSelect, annual }: { id: AiPlan; current: AiPlan; onSelect: (id: AiPlan) => void; annual?: boolean }) {
  const selected = id === current;
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={`mt-auto flex w-full items-center justify-center gap-1 rounded-full py-2.5 text-[10px] font-bold transition active:scale-[0.99] ${selected ? "bg-[#f1ece6] text-[#8c8074]" : annual ? "bg-[#438f7b] text-white" : "bg-[#e88247] text-white"}`}
    >
      {selected ? <><Check className="h-3.5 w-3.5" />当前套餐</> : <>立即开通<ChevronRight className="h-3.5 w-3.5" /></>}
    </button>
  );
}

function BenefitList({ items, tone }: { items: string[]; tone: MarketPlan["tone"] }) {
  return (
    <ul className="mb-4 space-y-2">
      {items.map((text) => (
        <li key={text} className="flex items-start gap-2 text-[9px] leading-relaxed text-[#596575]">
          <span className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full ${tone === "annual" ? "bg-[#eaf7f2] text-[#3d947d]" : tone === "featured" ? "bg-[#fff0df] text-[#db7d3a]" : "bg-[#f1f3f6] text-[#708090]"}`}><Check className="h-2.5 w-2.5" strokeWidth={3} /></span>
          {text}
        </li>
      ))}
    </ul>
  );
}

export default function RightsPage() {
  const { plan, setPlan, labels } = useAiPlan();
  const currentStage = tierStage[plan];

  return (
    <MobileShell>
      <AppTopBar title="套餐与权益" showBack backHref="/" />
      <main className="space-y-4 px-4 pb-5">
        <section className="overflow-hidden rounded-[1.2rem] border border-[#f0cfaa] bg-[linear-gradient(135deg,#fff5e7_0%,#ffe4c7_100%)] p-4 shadow-[0_10px_25px_rgb(171_111_56/0.09)]">
          <div className="flex items-start justify-between gap-3">
            <div><p className="text-[8px] font-bold tracking-[0.12em] text-[#c57539]">当前套餐</p><h1 className="mt-1 text-[18px] font-extrabold text-primary-deep">{labels[plan]}</h1><p className="mt-1 text-[9px] text-[#8e725c]">左右滑动查看全部线上套餐</p></div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/75 text-[#dd843f]"><Crown className="h-5 w-5" /></span>
          </div>
          <div className="mt-4 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1">
            {[
              { stage: 1, price: "9.9元", label: "单项月包" },
              { stage: 2, price: "19.9元", label: "综合月包" },
              { stage: 3, price: "249元", label: "全年守护" },
            ].map((item, index) => (
              <div key={item.stage} className="contents">
                <div className={`rounded-xl border px-1 py-2 text-center ${currentStage === item.stage ? "border-[#e58a4b] bg-white text-[#d87836] shadow-sm" : currentStage > item.stage ? "border-[#d8e9e3] bg-[#f1faf7] text-[#4a8b79]" : "border-white/70 bg-white/45 text-[#a79483]"}`}><strong className="block text-[11px]">{item.price}</strong><span className="mt-0.5 block text-[7px]">{item.label}</span></div>
                {index < 2 ? <ChevronRight className={`h-3.5 w-3.5 ${currentStage > item.stage ? "text-[#58a08c]" : "text-[#d4b99e]"}`} /> : null}
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-2.5 flex items-end justify-between px-0.5">
            <div><p className="text-[8px] font-bold text-[#d07a3b]">线上权益套餐</p><h2 className="mt-0.5 text-[15px] font-extrabold text-primary-deep">选择适合你的守护方案</h2></div>
            <span className="flex items-center text-[8px] text-[#8b94a0]">左右滑动<ChevronRight className="h-3 w-3" /></span>
          </div>

          <div className="-mx-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex w-max snap-x snap-mandatory items-stretch gap-3 pr-8">
              {marketPlans.map((item) => {
                const selected = plan === item.id;
                const cardStyle = item.tone === "featured"
                  ? selected ? "border-[#e38a4d] bg-[#fffaf5] shadow-[0_10px_28px_rgb(182_112_57/0.13)]" : "border-[#efbd87] bg-[#fffdf9] shadow-[0_8px_22px_rgb(182_112_57/0.08)]"
                  : item.tone === "annual"
                    ? selected ? "border-[#4e9681] bg-[#f5fbf9] shadow-[0_10px_28px_rgb(61_128_109/0.12)]" : "border-[#b9d9d0] bg-[#fbfefd]"
                    : selected ? "border-[#e38a4d] bg-[#fffaf5] shadow-[0_8px_22px_rgb(182_112_57/0.1)]" : "border-[#e7e2dc] bg-white";

                return (
                  <article key={item.id} className={`relative flex w-[calc(100vw-3.5rem)] max-w-[320px] min-w-[280px] snap-start flex-col overflow-hidden rounded-[1.2rem] border p-4 ${cardStyle}`}>
                    {item.tone === "featured" ? <span className="absolute right-0 top-0 rounded-bl-xl bg-[#e88247] px-3 py-1.5 text-[7px] font-bold text-white">主推套餐</span> : null}
                    {item.tone === "annual" ? <span className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#eaf7f2]" /> : null}
                    <div className="relative flex items-start justify-between gap-3 pr-1">
                      <div><span className={`text-[8px] font-bold ${item.tone === "annual" ? "text-[#438c78]" : "text-[#d07a3b]"}`}>{item.focus}</span><h3 className="mt-1 text-[16px] font-extrabold">{item.name}</h3></div>
                      <div className="mt-5 shrink-0 text-right"><strong className={`block text-[16px] ${item.tone === "annual" ? "text-[#3d8d77]" : "text-[#df7d3b]"}`}>{item.price}</strong><span className="text-[7px] text-[#9b8777]">{item.period}</span></div>
                    </div>
                    {item.tone === "featured" ? <div className="mt-3 rounded-xl bg-[#fff3e4] px-3 py-2.5"><p className="flex items-center gap-1.5 text-[9px] font-extrabold text-[#c86f31]"><Sparkles className="h-3.5 w-3.5" />一张卡覆盖多类常用AI权益</p></div> : null}
                    {item.tone === "annual" ? <div className="relative mt-3 rounded-xl bg-[#eaf7f2] px-3 py-2.5"><p className="flex items-center gap-1.5 text-[9px] font-extrabold text-[#397f6d]"><Check className="h-3.5 w-3.5" />全年连续守护与长期养护</p></div> : null}
                    <div className="my-3 border-t border-dashed border-[#e8e1d9]" />
                    <p className="mb-2 text-[8px] font-bold text-[#8f7968]">套餐权益</p>
                    <BenefitList items={item.items} tone={item.tone} />
                    <SelectButton id={item.id} current={plan} onSelect={setPlan} annual={item.tone === "annual"} />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <button type="button" onClick={() => setPlan("free")} className="mx-auto block text-[8px] text-[#9a9da2]">切换为免费用户演示</button>
      </main>
    </MobileShell>
  );
}
