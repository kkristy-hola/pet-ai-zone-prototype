"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Plus, X } from "lucide-react";
import { usePets } from "@/state/pets-context";

export function PetPickerSheet({ onClose }: { onClose: () => void }) {
  const { pets, selectedPetId, setSelectedPetId } = usePets();

  return (
    <div className="absolute inset-0 z-50 flex items-end bg-black/45" role="dialog" aria-modal="true" aria-label="选择宠物">
      <button type="button" aria-label="关闭宠物列表" className="absolute inset-0" onClick={onClose} />
      <section className="relative z-10 w-full rounded-t-[1.35rem] bg-[#f7f8fb] px-4 pb-[max(1.15rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-16px_38px_rgb(20_35_57/0.16)]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#d5d9e0]" />
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[17px] font-bold text-primary-deep">我的宠物</h2>
          <button type="button" onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#6f7b8b]" aria-label="关闭"><X className="h-4 w-4" /></button>
        </div>
        <div className="max-h-[330px] space-y-2 overflow-y-auto">
          {pets.map((pet, index) => {
            const active = selectedPetId === pet.id || (selectedPetId === "all" && index === 0);
            return (
              <div key={pet.id} className={`flex items-center gap-3 rounded-[1rem] border p-3 ${active ? "border-[#76a8f9] bg-[#eef5ff]" : "border-transparent bg-white"}`}>
                <button type="button" className="flex min-w-0 flex-1 items-center gap-3 text-left" onClick={() => { setSelectedPetId(pet.id); onClose(); }}>
                  <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#eef1f5]"><Image src={pet.avatarUrl} alt={pet.name} fill className="object-cover" /></span>
                  <span className="min-w-0 flex-1"><strong className="block truncate text-[13px]">{pet.name}</strong><small className="mt-1 block truncate text-[9px] text-teal-muted">{pet.ageLabel}｜{pet.gender === "male" ? "弟弟" : pet.gender === "female" ? "妹妹" : "未知"}｜{pet.breed}</small></span>
                  {active ? <Check className="h-4 w-4 shrink-0 text-primary" /> : null}
                </button>
                <Link href="/pets/edit" onClick={() => setSelectedPetId(pet.id)} className="shrink-0 text-[9px] font-bold text-primary">编辑档案</Link>
              </div>
            );
          })}
        </div>
        <Link href="/pets/add" className="pdf-blue-button mt-4 w-full gap-1"><Plus className="h-4 w-4" />添加宠物</Link>
      </section>
    </div>
  );
}
