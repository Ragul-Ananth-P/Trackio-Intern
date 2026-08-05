import type { Condition } from "../../types";

const toneByCondition: Record<Condition, string> = {
  Mint: "border-brass-500 text-brass-600 dark:text-brass-400",
  "Near Mint": "border-sage-500 text-sage-500",
  Excellent: "border-sage-500 text-sage-500",
  Good: "border-ink-700/40 text-ink-700 dark:border-parchment-300/40 dark:text-parchment-300",
  Fair: "border-burgundy-500 text-burgundy-600 dark:text-burgundy-500",
};

export function ConditionBadge({ condition }: { condition: Condition }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider ${toneByCondition[condition]}`}
    >
      {condition}
    </span>
  );
}
