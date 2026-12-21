import type { MessageKey } from "@/i18n";
import type { SessionTone } from "@/lib/lanes/sessionTone";

export type DemoLaneStatus = "waiting" | "running" | "unread" | "idle";

export interface DemoLane {
  id: string;
  repo: MessageKey;
  name: MessageKey;
  branch: string;
  title: MessageKey;
  status: DemoLaneStatus;
  files: number;
  agent: MessageKey;
  age: { unit: "minutes" | "hours" | "now"; count: number };
}

export const demoLaneTone: Record<DemoLaneStatus, SessionTone> = {
  waiting: "waiting",
  running: "live",
  unread: "idle",
  idle: "idle",
};

export const demoLaneStatusKey: Record<DemoLaneStatus, MessageKey> = {
  waiting: "demo.statusWaiting",
  running: "demo.statusRunning",
  unread: "demo.statusUnread",
  idle: "demo.statusIdle",
};

export const demoLanes: DemoLane[] = [
  { id: "retry-policy", repo: "demo.repoApi", name: "demo.laneRetryPolicy", branch: "lf/retry-policy", title: "demo.laneRetryPolicyTitle", status: "waiting", files: 4, agent: "demo.agentClaude", age: { unit: "now", count: 0 } },
  { id: "oauth-refresh", repo: "demo.repoApi", name: "demo.laneOauth", branch: "lf/oauth-refresh", title: "demo.laneOauthTitle", status: "running", files: 6, agent: "demo.agentCodex", age: { unit: "minutes", count: 1 } },
  { id: "rate-limits", repo: "demo.repoApi", name: "demo.laneRateLimits", branch: "lf/rate-limits", title: "demo.laneRateLimitsTitle", status: "unread", files: 2, agent: "demo.agentClaude", age: { unit: "minutes", count: 6 } },
  { id: "checkout-redesign", repo: "demo.repoWeb", name: "demo.laneCheckout", branch: "lf/checkout-redesign", title: "demo.laneCheckoutTitle", status: "running", files: 3, agent: "demo.agentClaude", age: { unit: "minutes", count: 3 } },
  { id: "search-filters", repo: "demo.repoWeb", name: "demo.laneSearch", branch: "lf/search-filters", title: "demo.laneSearchTitle", status: "idle", files: 1, agent: "demo.agentCodex", age: { unit: "minutes", count: 40 } },
];
