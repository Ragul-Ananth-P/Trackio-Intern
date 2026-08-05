export function PriceTag({ price }: { price: number }) {
  return (
    <span className="inline-flex items-center rounded-sm bg-ledger-900 px-2 py-1 font-mono text-xs font-semibold text-brass-400 dark:bg-brass-500 dark:text-ledger-950">
      ${price.toLocaleString()}
    </span>
  );
}
