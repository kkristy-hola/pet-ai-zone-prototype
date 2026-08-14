import Image from "next/image";
import Link from "next/link";
import { Camera, ChevronLeft, Heart, MessageCircleMore, PawPrint, Sparkles } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";

const futureMoments = [
  { label: "晒日常", icon: Camera, tone: "bg-[#fff0dd] text-[#de853f]" },
  { label: "认识同好", icon: MessageCircleMore, tone: "bg-[#ffe9e5] text-[#df7662]" },
  { label: "收藏回忆", icon: Heart, tone: "bg-[#f2edff] text-[#8a70c8]" },
];

export default function CommunityPage() {
  return (
    <MobileShell>
      <div className="min-h-full bg-[linear-gradient(180deg,#fff0d8_0%,#fff8f2_38%,#f7f7fa_100%)] pb-7">
        <AppTopBar title="宠友圈" showBack backHref="/" />

        <main className="space-y-4 px-4 pt-1">
          <section className="relative overflow-hidden rounded-[1.5rem] border border-[#f1c6aa] bg-[linear-gradient(145deg,#fff6e8_0%,#ffe1d8_100%)] px-5 pb-6 pt-7 text-center shadow-[0_14px_32px_rgb(154_91_57/0.12)]">
            <span className="absolute left-5 top-5 h-2.5 w-2.5 rounded-full bg-[#f6bd68]/60" />
            <Sparkles className="absolute right-6 top-5 h-5 w-5 text-[#efa062]" aria-hidden />
            <PawPrint className="absolute -bottom-3 -left-2 h-14 w-14 rotate-[18deg] text-white/55" aria-hidden />

            <div className="relative mx-auto h-[128px] w-[190px]" aria-hidden>
              <span className="absolute left-3 top-8 h-[88px] w-[75px] -rotate-[9deg] overflow-hidden rounded-[1rem] border-[5px] border-white bg-[#f3d2ae] shadow-[0_9px_18px_rgb(107_70_46/0.16)]">
                <Image src="/placeholders/pet-avatar.svg" alt="" fill priority className="object-cover" />
              </span>
              <span className="absolute right-5 top-2 flex h-[92px] w-[78px] rotate-[8deg] items-center justify-center rounded-[1rem] border-[5px] border-white bg-[#ffd2ca] text-[#df765f] shadow-[0_9px_18px_rgb(107_70_46/0.15)]">
                <PawPrint className="h-10 w-10" strokeWidth={1.7} />
              </span>
              <span className="absolute bottom-0 left-[78px] rounded-full border-[3px] border-white bg-[#f3985c] px-3 py-1 text-[9px] font-black text-white shadow-md">汪！喵！</span>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full bg-white/75 px-3 py-1 text-[9px] font-extrabold text-[#d57458]">
              <Sparkles className="h-3 w-3" /> 待开放
            </span>
            <h2 className="mt-3 text-[21px] font-black tracking-tight text-[#5b382f]">毛孩子们正在赶来</h2>
            <p className="mx-auto mt-2 max-w-[250px] text-[10px] leading-5 text-[#9a6c60]">未来可以在这里分享爱宠日常，也可以围观其他宠友的可爱瞬间。</p>
          </section>

          <section className="rounded-[1.15rem] border border-[#eee1d7] bg-white p-4 shadow-[0_8px_22px_rgb(85_61_41/0.05)]">
            <p className="text-[10px] font-extrabold text-[#6a4a40]">以后可以在这里</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {futureMoments.map(({ label, icon: Icon, tone }) => (
                <div key={label} className="rounded-[0.9rem] bg-[#faf8f6] px-2 py-3 text-center">
                  <span className={`mx-auto flex h-8 w-8 items-center justify-center rounded-xl ${tone}`}><Icon className="h-4 w-4" strokeWidth={1.8} /></span>
                  <span className="mt-1.5 block text-[8px] font-bold text-[#72554b]">{label}</span>
                </div>
              ))}
            </div>
          </section>

          <Link href="/" className="flex w-full items-center justify-center gap-1 rounded-full bg-[#e9855e] py-3 text-[11px] font-bold text-white shadow-[0_8px_18px_rgb(213_112_76/0.2)] transition active:scale-[0.985]">
            <ChevronLeft className="h-4 w-4" /> 返回首页
          </Link>
        </main>
      </div>
    </MobileShell>
  );
}
