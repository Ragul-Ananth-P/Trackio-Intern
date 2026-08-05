export type Category =
  | "Trading Cards"
  | "Coins"
  | "Comics"
  | "Vinyl Records"
  | "Stamps"
  | "Watches"
  | "Action Figures"
  | "Vintage Toys";

export type Condition = "Mint" | "Near Mint" | "Excellent" | "Good" | "Fair";

export interface Seller {
  id: string;
  name: string;
  location: string;
  avatarSeed: string;
  rating: number;
}

export interface MarketItem {
  id: string;
  title: string;
  category: Category;
  condition: Condition;
  price: number;
  imageSeed: string;
  imageBroken?: boolean;
  sellerId: string;
  createdAt: string; // ISO date
  description: string;
}

export interface CommunityUser {
  id: string;
  name: string;
  avatarSeed: string;
}

export interface CommunityPost {
  id: string;
  userId: string;
  itemCategory: Category;
  caption: string;
  imageSeed: string;
  imageBroken?: boolean;
  likes: number;
  comments: number;
  createdAt: string;
}

export type CollectionType = "owned" | "wishlist" | "selling";

export interface CollectionEntry {
  id: string; // entry id
  itemId: string; // MarketItem id
  collectionType: CollectionType;
  dateAdded: string;
  estimatedValue: number;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: "success" | "error" | "info";
}
