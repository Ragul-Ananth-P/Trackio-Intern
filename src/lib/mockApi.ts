/**
 * Simulates a real network request: adds latency and a small chance of
 * failure so the UI has to handle loading and error states honestly,
 * the same way it would against a live backend.
 */
export function mockFetch<T>(
  data: T,
  { delay = 650, failRate = 0.08 }: { delay?: number; failRate?: number } = {}
): Promise<T> {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      if (Math.random() < failRate) {
        reject(new Error("The catalog server did not respond in time."));
        return;
      }
      resolve(data);
    }, delay);
  });
}
