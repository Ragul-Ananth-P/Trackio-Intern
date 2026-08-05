export function CatalogNumber({ id }: { id: string }) {
  const num = id.replace(/\D/g, "").padStart(4, "0");
  return (
    <span className="absolute left-2 top-2 z-10 rounded-sm bg-parchment-50/90 px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-ink-700 shadow-sm dark:bg-ledger-950/85 dark:text-parchment-200">
      No. {num}
    </span>
  );
}
