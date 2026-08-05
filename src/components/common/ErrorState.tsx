import { AlertTriangle } from "lucide-react";

interface ErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export function ErrorState({ message = "The catalog could not be loaded.", onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-burgundy-500/40 bg-burgundy-500/5 px-6 py-16 text-center">
      <AlertTriangle size={32} strokeWidth={1.3} className="text-burgundy-500" />
      <p className="font-display text-lg text-ink-900 dark:text-parchment-100">Something went wrong</p>
      <p className="max-w-sm text-sm text-sage-500">{message}</p>
      <button
        onClick={onRetry}
        className="mt-2 rounded-md border border-burgundy-500 px-4 py-2 text-sm font-medium text-burgundy-600 transition hover:bg-burgundy-500 hover:text-parchment-50 dark:text-burgundy-500"
      >
        Try again
      </button>
    </div>
  );
}
