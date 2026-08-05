import type { LucideIcon } from "lucide-react";
import { Archive } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ icon: Icon = Archive, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-brass-500/40 px-6 py-16 text-center">
      <Icon size={32} strokeWidth={1.3} className="text-brass-500" />
      <p className="font-display text-lg text-ink-900 dark:text-parchment-100">{title}</p>
      {description && (
        <p className="max-w-sm text-sm text-sage-500">{description}</p>
      )}
      {action && (
        <button
          onClick={action.onClick}
          className="mt-2 rounded-md bg-brass-500 px-4 py-2 text-sm font-medium text-ledger-950 transition hover:bg-brass-600"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
