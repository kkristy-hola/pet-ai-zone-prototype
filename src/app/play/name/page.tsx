"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, PawPrint, RefreshCw, WandSparkles } from "lucide-react";
import { QuotaBadge } from "@/components/ai/QuotaBadge";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { usePets } from "@/state/pets-context";

const styles = ["可爱", "国风", "独特", "英文"] as const;

const namesByStyle = {
  可爱: [
    { name: "团团", meaning: "圆满可爱，听起来亲切好记" },
    { name: "麦芽", meaning: "温暖活泼，适合阳光系爱宠" },
    { name: "奶盖", meaning: "软萌甜蜜，自带治愈感" },
    { name: "元宝", meaning: "喜气又有福气，叫起来响亮" },
    { name: "布丁", meaning: "柔软甜美，适合黏人的小伙伴" },
    { name: "可乐", meaning: "快乐有活力，每天带来好心情" },
  ],
  国风: [
    { name: "长安", meaning: "平安顺遂，寓意长久陪伴" },
    { name: "如意", meaning: "事事顺心，也有吉祥的祝福" },
    { name: "青团", meaning: "清新可爱，带一点春日气息" },
    { name: "小满", meaning: "知足圆满，温柔又有生活感" },
    { name: "云舟", meaning: "自在轻快，适合爱探索的伙伴" },
    { name: "星河", meaning: "闪亮独特，寄托长久守护" },
  ],
  独特: [
    { name: "奥利奥", meaning: "黑白分明，个性鲜活" },
    { name: "雷达", meaning: "机灵敏锐，对世界充满好奇" },
    { name: "岛屿", meaning: "安静治愈，是专属的小世界" },
    { name: "橘子汽水", meaning: "清爽活泼，记忆点十足" },
    { name: "星期八", meaning: "把陪伴延长到想象中的一天" },
    { name: "小宇宙", meaning: "能量满满，有自己的独特世界" },
  ],
  英文: [
    { name: "Milo", meaning: "温柔友善，发音简单清楚" },
    { name: "Lucky", meaning: "代表幸运，也传递美好祝福" },
    { name: "Coco", meaning: "俏皮亲切，适合活泼的小伙伴" },
    { name: "Sunny", meaning: "像阳光一样热情明亮" },
    { name: "Buddy", meaning: "最好的伙伴，强调长久陪伴" },
    { name: "Mocha", meaning: "温暖浓郁，带一点慵懒气质" },
  ],
};

export default function NamePage() {
  const { pets, selectedPetId, updatePet } = usePets();
  const pet = selectedPetId === "all" ? pets[0] : pets.find((item) => item.id === selectedPetId) ?? pets[0];
  const [style, setStyle] = useState<(typeof styles)[number]>("可爱");
  const [selectedName, setSelectedName] = useState(namesByStyle.可爱[0].name);
  const [savedName, setSavedName] = useState("");

  const suggestions = namesByStyle[style];

  function chooseStyle(nextStyle: (typeof styles)[number]) {
    setStyle(nextStyle);
    setSelectedName(namesByStyle[nextStyle][0].name);
    setSavedName("");
  }

  function saveName() {
    if (!pet) return;
    updatePet(pet.id, { name: selectedName });
    setSavedName(selectedName);
  }

  return (
    <MobileShell>
      <AppTopBar title="AI取名" showBack backHref="/" rightSlot={<QuotaBadge>免费体验</QuotaBadge>} />
      <main className="space-y-4 px-4 pb-5">
        <section className="relative overflow-hidden rounded-[1.2rem] bg-gradient-to-br from-[#f3ecff] via-[#fff2e8] to-[#ffe7d2] p-5">
          <p className="text-[10px] font-bold text-[#8569c5]">把喜欢和祝福藏进名字里</p>
          <h1 className="mt-1 max-w-[72%] text-[22px] font-extrabold">为{pet?.name ?? "爱宠"}找一个专属名字</h1>
          <p className="mt-2 max-w-[72%] text-[9px] leading-relaxed text-teal-muted">结合品种、性格和喜欢的风格，生成好听又有寓意的名字。</p>
          <span className="absolute right-5 top-7 flex h-16 w-16 items-center justify-center rounded-full bg-white/80 text-[#8b6fd0] shadow-sm"><WandSparkles className="h-8 w-8" /></span>
        </section>

        <section className="flex items-center gap-3 rounded-[1rem] bg-white p-3.5 shadow-[0_6px_18px_rgb(55_76_107/0.045)]">
          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#f2f3f6]"><Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt="宠物头像" fill className="object-cover" /></span>
          <div className="min-w-0"><p className="truncate text-[12px] font-bold">{pet?.name ?? "爱宠"}</p><p className="mt-1 text-[9px] text-teal-muted">{pet?.breed ?? "宠物"} · {pet?.gender === "female" ? "女生" : pet?.gender === "male" ? "男生" : "性别未知"}</p></div>
        </section>

        <section>
          <h2 className="text-[13px] font-bold">喜欢哪种感觉？</h2>
          <div className="mt-2.5 grid grid-cols-4 gap-2">
            {styles.map((item) => <button key={item} type="button" onClick={() => chooseStyle(item)} className={`rounded-full py-2 text-[9px] font-bold transition ${style === item ? "bg-[#8b70cf] text-white shadow-[0_5px_14px_rgb(109_84_170/0.18)]" : "border border-[#e4e2ea] bg-white text-[#6d6d79]"}`}>{item}</button>)}
          </div>
        </section>

        <section className="rounded-[1.1rem] bg-white p-4 shadow-[0_7px_20px_rgb(55_76_107/0.045)]">
          <div className="flex items-center justify-between"><h2 className="text-[13px] font-bold">为你推荐</h2><button type="button" onClick={() => chooseStyle(style)} className="flex items-center gap-1 text-[8px] font-bold text-[#866cc3]"><RefreshCw className="h-3 w-3" />换一批</button></div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {suggestions.map((item) => {
              const selected = selectedName === item.name;
              return <button key={item.name} type="button" onClick={() => { setSelectedName(item.name); setSavedName(""); }} className={`rounded-[0.9rem] border p-3 text-left transition ${selected ? "border-[#9a81d7] bg-[#f4efff]" : "border-[#ece9f0] bg-[#fbfbfc]"}`}><span className="flex items-center justify-between"><strong className="text-[14px] text-primary-deep">{item.name}</strong>{selected ? <Check className="h-3.5 w-3.5 text-[#8569c5]" /> : null}</span><span className="mt-1.5 block text-[8px] leading-relaxed text-teal-muted">{item.meaning}</span></button>;
            })}
          </div>
        </section>

        <button type="button" onClick={saveName} className="flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#9b7cda] to-[#e38dad] py-3 text-[11px] font-bold text-white shadow-[0_8px_20px_rgb(147_104_184/0.18)]"><PawPrint className="h-4 w-4" />{savedName ? `已设为“${savedName}”` : `使用“${selectedName}”这个名字`}</button>
      </main>
    </MobileShell>
  );
}
