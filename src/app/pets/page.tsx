"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { usePets } from "@/state/pets-context";

export default function PetsPage() {
  const { pets, selectedPetId, setSelectedPetId } = usePets();
  return (
    <MobileShell withBottomNav={false}>
      <AppTopBar title="我的宠物" showBack backHref="/profile" />
      <main className="flex min-h-[720px] flex-col px-4">
        <div className="space-y-2.5">
          {pets.map((pet) => {
            const active = selectedPetId === pet.id || (selectedPetId === "all" && pet === pets[0]);
            return <button key={pet.id} onClick={() => setSelectedPetId(pet.id)} className={`flex w-full items-center gap-3 rounded-[1rem] border p-3 text-left ${active ? "border-primary bg-[#eef5ff]" : "border-transparent bg-white"}`}><span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full"><Image src={pet.avatarUrl} alt={pet.name} fill className="object-cover" /></span><div className="min-w-0 flex-1"><p className="text-[13px] font-bold">{pet.name}</p><p className="mt-1 truncate text-[9px] text-teal-muted">{pet.ageLabel}｜{pet.gender === "male" ? "弟弟" : "妹妹"}｜{pet.breed}</p></div>{active ? <Check className="h-4 w-4 text-primary"/> : null}<Link href="/pets/edit" onClick={(event) => { event.stopPropagation(); setSelectedPetId(pet.id); }} className="text-[9px] font-bold text-primary">编辑档案</Link></button>;
          })}
        </div>
        <Link href="/pets/edit" className="pdf-blue-button mt-auto w-full gap-1"><Plus className="h-4 w-4"/>添加宠物</Link>
      </main>
    </MobileShell>
  );
}
