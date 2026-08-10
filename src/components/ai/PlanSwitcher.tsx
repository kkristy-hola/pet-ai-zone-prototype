"use client";

import { ChevronDown } from "lucide-react";
import { useAiPlan, type AiPlan } from "@/state/ai-plan-context";

const plans: AiPlan[] = ["free", "daily", "health", "emotion", "science", "lifecycle"];

export function PlanSwitcher({ compact = false }: { compact?: boolean }) {
  const { plan, setPlan, labels } = useAiPlan();
  return (
    <label className={`relative inline-flex items-center rounded-full bg-[#edf4ff] text-primary ${compact ? "px-2 py-1" : "px-3 py-2"}`}>
      <span className={`${compact ? "text-[9px]" : "text-[10px]"} font-bold`}>{labels[plan]}</span>
      <ChevronDown className="ml-1 h-3 w-3" />
      <select aria-label="切换原型演示档位" className="absolute inset-0 cursor-pointer opacity-0" value={plan} onChange={(event) => setPlan(event.target.value as AiPlan)}>
        {plans.map((item) => <option key={item} value={item}>{labels[item]}</option>)}
      </select>
    </label>
  );
}
