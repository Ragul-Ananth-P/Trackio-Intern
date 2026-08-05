import type { CommunityPost, Category } from "../types";
import { communityUsers } from "./people";

interface PostSeed {
  caption: string;
  category: Category;
}

const seeds: PostSeed[] = [
  { caption: "Finally completed my rookie card run after three years of hunting. Worth every trade.", category: "Trading Cards" },
  { caption: "Found this Morgan dollar at an estate sale for a few dollars. Still can't believe the luck.", category: "Coins" },
  { caption: "My golden age comics finally have a proper display case. Spines are so happy right now.", category: "Comics" },
  { caption: "First pressing day at the record shop. My shelves are begging for mercy.", category: "Vinyl Records" },
  { caption: "Restored the mounting on my stamp album this weekend. Therapeutic and terrifying in equal parts.", category: "Stamps" },
  { caption: "Serviced this dive watch myself for the first time. Movement runs beautifully now.", category: "Watches" },
  { caption: "Tin robot collection is officially out of shelf space. Send help, or more shelves.", category: "Action Figures" },
  { caption: "This wooden train set belonged to my grandfather. Repainted it exactly as it was.", category: "Vintage Toys" },
  { caption: "Traded three doubles for this holo card today. Absolutely thrilled with the swap.", category: "Trading Cards" },
  { caption: "Cleaned a batch of ancient coins using conservation-safe methods only, patina intact.", category: "Coins" },
  { caption: "Picked up an underground comix first print at a flea market for pocket change.", category: "Comics" },
  { caption: "Jazz trio pressing sounds incredible on the new needle. Warm and full.", category: "Vinyl Records" },
  { caption: "New commemorative block just arrived, mint condition and never hinged.", category: "Stamps" },
  { caption: "Pocket watch case cleaned up beautifully after a gentle polish.", category: "Watches" },
  { caption: "Kaiju figure shelf reorganized by era. Feels like a tiny museum now.", category: "Action Figures" },
  { caption: "Clockwork carousel still chimes perfectly after all these decades.", category: "Vintage Toys" },
  { caption: "Championship insert set complete at last, chasing the last card for two years.", category: "Trading Cards" },
  { caption: "Byzantine solidus with the sharpest portrait I've seen in this grade.", category: "Coins" },
];

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}
const rand = seededRandom(7);

function daysAgoIso(days: number) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

export const communityPosts: CommunityPost[] = seeds.map((seed, index) => {
  const user = communityUsers[index % communityUsers.length];
  return {
    id: `post-${index + 1}`,
    userId: user.id,
    itemCategory: seed.category,
    caption: seed.caption,
    imageSeed: `post-${index + 1}`,
    imageBroken: index === 5,
    likes: 4 + Math.floor(rand() * 240),
    comments: Math.floor(rand() * 32),
    createdAt: daysAgoIso(Math.floor(rand() * 30)),
  };
});
