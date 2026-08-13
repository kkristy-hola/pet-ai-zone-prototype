import type { AiPlan } from "@/state/ai-plan-context";

export type AiCapability =
  | "chat"
  | "report"
  | "consult"
  | "healthScan"
  | "faceEmotion"
  | "voiceEmotion"
  | "dress"
  | "emoji";

type Quota = number | "unlimited";

const quotas: Record<AiPlan, Record<AiCapability, Quota>> = {
  free: { chat: 0, report: 0, consult: 0, healthScan: 0, faceEmotion: 0, voiceEmotion: 0, dress: 0, emoji: 0 },
  daily: { chat: 0, report: 1, consult: 0, healthScan: 0, faceEmotion: 0, voiceEmotion: 0, dress: 2, emoji: 2 },
  health: { chat: 10, report: 1, consult: 1, healthScan: 3, faceEmotion: 0, voiceEmotion: 0, dress: 0, emoji: 0 },
  emotion: { chat: 0, report: 0, consult: 0, healthScan: 0, faceEmotion: 2, voiceEmotion: 2, dress: 2, emoji: 2 },
  science: { chat: 50, report: 2, consult: 2, healthScan: 15, faceEmotion: 4, voiceEmotion: 0, dress: 4, emoji: 4 },
  lifecycle: { chat: "unlimited", report: 4, consult: 4, healthScan: 30, faceEmotion: 8, voiceEmotion: 8, dress: 8, emoji: 8 },
};

const used: Record<AiCapability, number> = {
  chat: 12,
  report: 1,
  consult: 1,
  healthScan: 3,
  faceEmotion: 1,
  voiceEmotion: 0,
  dress: 1,
  emoji: 0,
};

export function getQuota(plan: AiPlan, capability: AiCapability) {
  return quotas[plan][capability];
}

export function quotaText(plan: AiPlan, capability: AiCapability, prefix = "剩余") {
  const quota = getQuota(plan, capability);
  if (quota === "unlimited") return "不限次";
  if (quota === 0) return "待解锁";
  const remaining = Math.max(0, quota - used[capability]);
  if (remaining === 0) return "已用完";
  return `${prefix}${remaining}次`;
}

export function capabilityEnabled(plan: AiPlan, capability: AiCapability) {
  return getQuota(plan, capability) !== 0;
}

export function quotaExhausted(plan: AiPlan, capability: AiCapability) {
  const quota = getQuota(plan, capability);
  return quota !== 0 && quota !== "unlimited" && quota - used[capability] <= 0;
}
