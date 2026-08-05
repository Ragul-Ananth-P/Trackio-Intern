import { CheckCircle2, Info, XCircle, X } from "lucide-react";
import { useAppState } from "../../context/AppStateContext";

const toneStyles = {
  success: "border-brass-500 text-ink-900 dark:text-parchment-100",
  error: "border-burgundy-500 text-ink-900 dark:text-parchment-100",
  info: "border-sage-500 text-ink-900 dark:text-parchment-100",
};

const toneIcon = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
};

export function ToastContainer() {
  const { toasts, dismissToast } = useAppState();

  return (
    <div
      className="pointer-events-none fixed bottom-4 left-1/2 z-50 flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4 sm:bottom-6"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon = toneIcon[toast.tone];
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-2 rounded-md border bg-parchment-50/95 px-3 py-2.5 shadow-lg backdrop-blur dark:bg-ledger-900/95 ${toneStyles[toast.tone]}`}
          >
            <Icon size={16} className="shrink-0" />
            <span className="flex-1 text-sm">{toast.text}</span>
            <button
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="shrink-0 text-sage-500 hover:text-ink-900 dark:hover:text-parchment-100"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
