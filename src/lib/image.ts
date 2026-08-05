export function itemImageUrl(seed: string, broken?: boolean, size = 600) {
  if (broken) return "https://images.invalid/not-found.jpg";
  return `https://picsum.photos/seed/${seed}/${size}/${size}`;
}

export function avatarUrl(seed: string, broken?: boolean, size = 80) {
  if (broken) return "https://images.invalid/not-found.jpg";
  return `https://picsum.photos/seed/${seed}/${size}/${size}`;
}
