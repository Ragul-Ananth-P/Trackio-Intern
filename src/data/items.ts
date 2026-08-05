import type { MarketItem, Category, Condition } from "../types";
import { sellers } from "./people";

const categories: Category[] = [
  "Trading Cards",
  "Coins",
  "Comics",
  "Vinyl Records",
  "Stamps",
  "Watches",
  "Action Figures",
  "Vintage Toys",
];

const conditions: Condition[] = ["Mint", "Near Mint", "Excellent", "Good", "Fair"];

interface Seed {
  title: string;
  category: Category;
  description: string;
}

const seeds: Seed[] = [
  { title: "1998 Holographic Charizard", category: "Trading Cards", description: "First-edition shadowless holo, sleeved since day one." },
  { title: "Rookie Season Baseball Card Set", category: "Trading Cards", description: "Complete rookie set from a landmark season, corners sharp." },
  { title: "Vintage Basketball Autograph Card", category: "Trading Cards", description: "On-card autograph with certificate of authenticity." },
  { title: "1921 Morgan Silver Dollar", category: "Coins", description: "Struck at the Denver mint, lightly circulated." },
  { title: "Ancient Roman Denarius", category: "Coins", description: "Silver denarius from the reign of Trajan, cleaned and stable." },
  { title: "1943 Copper Wheat Penny", category: "Coins", description: "Rare wartime error strike, professionally graded." },
  { title: "Amazing Fantasy #15 Reprint", category: "Comics", description: "Facsimile edition of the first Spider-Man appearance." },
  { title: "Golden Age Detective Comics", category: "Comics", description: "1940s detective pulp issue, spine intact." },
  { title: "Signed Graphic Novel First Print", category: "Comics", description: "Artist-signed first printing with sketch on title page." },
  { title: "Original Pressing Blue Note LP", category: "Vinyl Records", description: "Deep groove first pressing, RVG stamped." },
  { title: "70s Progressive Rock Gatefold LP", category: "Vinyl Records", description: "Gatefold sleeve with original inner art intact." },
  { title: "Motown Soul 45 Single", category: "Vinyl Records", description: "Original label 45rpm single, minimal surface noise." },
  { title: "Penny Black First Issue Stamp", category: "Stamps", description: "The world's first adhesive postage stamp, four margins." },
  { title: "Inverted Jenny Reproduction Sheet", category: "Stamps", description: "Museum-quality reproduction sheet for study collections." },
  { title: "Commemorative Olympic Stamp Block", category: "Stamps", description: "Mint block of four, never hinged." },
  { title: "1960s Automatic Dive Watch", category: "Watches", description: "Serviced automatic movement, original bezel insert." },
  { title: "Art Deco Pocket Watch", category: "Watches", description: "Hand-wound movement, engraved case back." },
  { title: "Chronograph Pilot Watch", category: "Watches", description: "Manual chronograph with cream lume dial." },
  { title: "Vintage Tin Robot Toy", category: "Action Figures", description: "Battery-operated tin robot, working sparks feature." },
  { title: "Boxed Superhero Action Figure", category: "Action Figures", description: "Mint on card, unpunched bubble." },
  { title: "Articulated Kaiju Figure", category: "Action Figures", description: "Soft vinyl kaiju with original tag." },
  { title: "Wooden Pull-String Toy Train", category: "Vintage Toys", description: "Hand-painted wooden train, all wheels intact." },
  { title: "Clockwork Tin Carousel", category: "Vintage Toys", description: "Working clockwork mechanism, chimes on rotation." },
  { title: "Collector's Yo-Yo Display Set", category: "Vintage Toys", description: "Set of six vintage yo-yos with display case." },
  { title: "Championship Set Trading Cards", category: "Trading Cards", description: "Full championship insert set, near mint corners." },
  { title: "Byzantine Gold Solidus", category: "Coins", description: "Well-struck gold solidus with strong portrait detail." },
  { title: "Underground Comix First Print", category: "Comics", description: "1970s underground comix, key first printing." },
  { title: "Jazz Trio Original Pressing", category: "Vinyl Records", description: "Rare jazz trio session, quiet vinyl surfaces." },
];

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

const rand = seededRandom(42);

function daysAgoIso(days: number) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

export const marketItems: MarketItem[] = seeds.map((seed, index) => {
  const seller = sellers[index % sellers.length];
  const condition = conditions[Math.floor(rand() * conditions.length)];
  const basePrice = 15 + Math.round(rand() * 980);
  return {
    id: `item-${index + 1}`,
    title: seed.title,
    category: seed.category,
    condition,
    price: basePrice,
    imageSeed: `collect-${index + 1}`,
    imageBroken: index === 11, // one deliberately broken image to exercise fallback UI
    sellerId: seller.id,
    createdAt: daysAgoIso(Math.floor(rand() * 60)),
    description: seed.description,
  };
});

export { categories, conditions };
