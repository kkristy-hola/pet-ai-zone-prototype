"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, FileText, History, PawPrint, Settings2, Crown } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { PlanSwitcher } from "@/components/ai/PlanSwitcher";
import { usePets } from "@/state/pets-context";

export default function ProfilePage() {
  const { pets, selectedPetId } = usePets();
  const pet = selectedPetId === "all" ? pets[0] : pets.find((item) => item.id === selectedPetId) ?? pets[0];
  return (
    <MobileShell>
      <AppTopBar title="我的" rightSlot={<PlanSwitcher compact />} />
      <main className="space-y-4 px-4">
        <section className="pdf-card flex items-center gap-3 p-4"><div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-[#eef2f7]"><Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt="宠物头像" fill className="object-cover" /></div><div className="min-w-0 flex-1"><h2 className="text-[18px] font-extrabold">{pet?.name ?? "尚未添加宠物"}</h2><p className="mt-1 text-[10px] text-teal-muted">{pet ? `${pet.ageLabel}｜${pet.gender === "male" ? "弟弟" : pet.gender === "female" ? "妹妹" : "未知"}｜${pet.breed}` : "完善档案后获得个性化服务"}</p><span className="mt-2 inline-flex rounded-full bg-[#eaf4ff] px-2 py-1 text-[8px] font-bold text-primary">档案完整度 86%</span></div><Link href="/pets" className="text-[10px] font-bold text-primary">管理</Link></section>
        <section className="space-y-2.5">
          {[
            { title: "我的宠物", desc: "添加、切换和编辑宠物档案", icon: PawPrint, href: "/pets" },
            { title: "套餐与权益", desc: "查看当前档位及剩余使用次数", icon: Crown, href: "/rights" },
            { title: "宠物综合日报", desc: "查看每日更新的模块化报告", icon: FileText, href: "/report" },
            { title: "历史记录", desc: "问答、问诊、识别和提醒记录", icon: History, href: "/report" },
            { title: "设置", desc: "消息通知和隐私设置", icon: Settings2, href: "/profile" },
          ].map(({ title, desc, icon: Icon, href }) => <Link key={title} href={href} className="pdf-card flex items-center gap-3 p-3.5"><span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#eef5ff] text-primary"><Icon className="h-5 w-5"/></span><div className="min-w-0 flex-1"><p className="text-[12px] font-bold">{title}</p><p className="mt-1 truncate text-[9px] text-teal-muted">{desc}</p></div><ChevronRight className="h-4 w-4 text-[#a9b2be]"/></Link>)}
        </section>
      </main>
    </MobileShell>
  );
}
