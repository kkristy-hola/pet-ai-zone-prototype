"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Camera, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { usePets } from "@/state/pets-context";

export default function PetEditPage() {
  const router = useRouter();
  const { pets, selectedPetId, updatePet, addPet } = usePets();
  const pet = selectedPetId === "all" ? pets[0] : pets.find((item) => item.id === selectedPetId);
  const [name, setName] = useState(pet?.name ?? "");
  const [weight, setWeight] = useState(pet?.weightKg ?? "");
  useEffect(() => { setName(pet?.name ?? ""); setWeight(pet?.weightKg ?? ""); }, [pet]);

  function save() {
    if (pet) updatePet(pet.id, { name: name || pet.name, weightKg: weight || pet.weightKg });
    else addPet({ name: name || "新宠物", breed: "金毛寻回犬", gender: "unknown", age: "1岁", weight: weight || "10", avatarUrl: "/placeholders/pet-avatar.svg" });
    router.push("/pets");
  }

  const rows = [
    ["宠物品种", pet?.breed ?? "请选择"], ["出生日期", "2025-06-08"], ["宠物性别", pet?.gender === "male" ? "弟弟" : pet?.gender === "female" ? "妹妹" : "未知"], ["绝育情况", "未绝育"], ["疫苗情况", "犬四联"], ["驱虫情况", "6个月内"], ["宠物性格", "温顺安静"], ["既往病史", "无"],
  ];
  return (
    <MobileShell withBottomNav={false}>
      <AppTopBar title={pet ? "编辑宠物" : "添加宠物"} showBack backHref="/pets" />
      <main className="px-4">
        <div className="flex flex-col items-center py-3"><div className="relative h-20 w-20 overflow-hidden rounded-full bg-[#c9ccd2]"><Image src={pet?.avatarUrl ?? "/placeholders/pet-avatar.svg"} alt="宠物头像" fill className="object-cover"/></div><button className="mt-2 flex items-center gap-1 text-[10px] font-bold text-primary-deep"><Camera className="h-3.5 w-3.5"/>修改头像</button></div>
        <section className="overflow-hidden rounded-[1rem] bg-white">
          <label className="flex min-h-12 items-center justify-between border-b border-[#eef1f5] px-4"><span className="text-[11px] font-bold">宠物昵称</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="请输入" className="w-36 border-0 text-right text-[10px] outline-none"/></label>
          {rows.slice(0,4).map(([label, value]) => <button key={label} className="flex min-h-12 w-full items-center justify-between border-b border-[#eef1f5] px-4 text-left"><span className="text-[11px] font-bold">{label}</span><span className="flex items-center gap-1 text-[10px] text-teal-muted">{value}<ChevronRight className="h-3.5 w-3.5"/></span></button>)}
          <label className="flex min-h-12 items-center justify-between border-b border-[#eef1f5] px-4"><span className="text-[11px] font-bold">宠物体重</span><span className="flex items-center gap-1"><input value={weight} onChange={(event) => setWeight(event.target.value.replace(/[^\d.]/g, ""))} className="w-16 border-0 text-right text-[10px] outline-none"/><small className="text-[9px] text-teal-muted">kg</small></span></label>
          {rows.slice(4).map(([label, value]) => <button key={label} className="flex min-h-12 w-full items-center justify-between border-b border-[#eef1f5] px-4 text-left last:border-0"><span className="text-[11px] font-bold">{label}</span><span className="flex items-center gap-1 text-[10px] text-teal-muted">{value}<ChevronRight className="h-3.5 w-3.5"/></span></button>)}
        </section>
        <button onClick={save} className="pdf-blue-button mt-5 w-full">确定</button>
      </main>
    </MobileShell>
  );
}
