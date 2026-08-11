"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type AiPlan = "free" | "daily" | "health" | "emotion" | "science" | "lifecycle";

const labels: Record<AiPlan, string> = {
  free: "免费用户",
  daily: "9.9元萌宠日常卡",
  health: "9.9元萌宠健康卡",
  emotion: "9.9元萌宠情绪卡",
  science: "19.9元科学养宠卡",
  lifecycle: "249元全周期守护年包",
};

const AiPlanContext = createContext<{ plan: AiPlan; setPlan: (plan: AiPlan) => void; labels: Record<AiPlan, string> } | null>(null);

export function AiPlanProvider({ children }: { children: ReactNode }) {
  const [plan, setPlan] = useState<AiPlan>("science");
  return <AiPlanContext.Provider value={{ plan, setPlan, labels }}>{children}</AiPlanContext.Provider>;
}

export function useAiPlan() {
  const value = useContext(AiPlanContext);
  if (!value) throw new Error("useAiPlan must be used inside AiPlanProvider");
  return value;
}
