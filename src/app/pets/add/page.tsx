"use client";

import { useState } from "react";
import { Camera, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { MobileShell } from "@/components/layout/MobileShell";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { usePets } from "@/state/pets-context";

export default function AddPetPage() {
  const router = useRouter();
  const { addPet } = usePets();
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("");

  function save() {
    addPet({ name: name || "新宠物", breed: "金毛寻回犬", gender: "unknown", age: "1岁", weight: weight || "10", avatarUrl: "/placeholders/pet-avatar.svg" });
    router.push("/");
  }

  const rows = [["宠物品种", "请选择"], ["出生日期", "请选择"], ["宠物性别", "请选择"], ["绝育情况", "请选择"], ["疫苗情况", "请选择"], ["驱虫情况", "请选择"], ["宠物性格", "请选择"], ["既往病史", "请选择"]];
  return <MobileShell><AppTopBar title="添加宠物" showBack backHref="/" /><main className="px-4 pb-4"><div className="flex flex-col items-center py-4"><span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#c9ccd2] text-white"><Camera className="h-7 w-7" /></span><button type="button" className="mt-2 text-[10px] font-bold">修改头像</button></div><section className="overflow-hidden rounded-[1rem] bg-white"><label className="flex min-h-12 items-center justify-between border-b border-[#eef1f5] px-4"><span className="text-[11px] font-bold">宠物昵称</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="请输入" className="w-36 border-0 text-right text-[10px] outline-none" /></label>{rows.slice(0, 4).map(([label, value]) => <button type="button" key={label} className="flex min-h-12 w-full items-center justify-between border-b border-[#eef1f5] px-4"><span className="text-[11px] font-bold">{label}</span><span className="flex items-center gap-1 text-[10px] text-teal-muted">{value}<ChevronRight className="h-3.5 w-3.5" /></span></button>)}<label className="flex min-h-12 items-center justify-between border-b border-[#eef1f5] px-4"><span className="text-[11px] font-bold">宠物体重</span><span className="flex items-center gap-1"><input value={weight} onChange={(event) => setWeight(event.target.value.replace(/[^\d.]/g, ""))} placeholder="请输入" className="w-20 border-0 text-right text-[10px] outline-none" /><small className="text-[9px] text-teal-muted">kg</small></span></label>{rows.slice(4).map(([label, value]) => <button type="button" key={label} className="flex min-h-12 w-full items-center justify-between border-b border-[#eef1f5] px-4 last:border-0"><span className="text-[11px] font-bold">{label}</span><span className="flex items-center gap-1 text-[10px] text-teal-muted">{value}<ChevronRight className="h-3.5 w-3.5" /></span></button>)}</section><button type="button" onClick={save} className="pdf-blue-button mt-5 w-full">确定</button></main></MobileShell>;
}
