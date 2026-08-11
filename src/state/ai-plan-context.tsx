"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type AiPlan = "free" | "daily" | "health" | "emotion" | "science" | "lifecycle";

const labels: Record<AiPlan, string> = {
  free: "免费用户",
  daily: "5元日常卡",
  health: "5元健康卡",
  emotion: "5元情绪卡",
  science: "10元科学养宠卡",
  lifecycle: "15元全周期卡",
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
