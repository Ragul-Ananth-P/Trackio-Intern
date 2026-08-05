import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CollectionEntry, CollectionType, ToastMessage } from "../types";
import { useLocalStorage } from "../lib/useLocalStorage";
import { marketItems } from "../data/items";

interface AppState {
  collections: CollectionEntry[];
  favorites: string[];
  likedPosts: string[];
  savedPosts: string[];
  darkMode: boolean;
  toasts: ToastMessage[];
  isInCollection: (itemId: string, type: CollectionType) => boolean;
  addToCollection: (itemId: string, type: CollectionType) => void;
  removeFromCollection: (entryId: string) => void;
  moveItem: (entryId: string, toType: CollectionType) => void;
  toggleFavorite: (itemId: string) => void;
  toggleLike: (postId: string) => void;
  toggleSavePost: (postId: string) => void;
  toggleDarkMode: () => void;
  pushToast: (text: string, tone?: ToastMessage["tone"]) => void;
  dismissToast: (id: string) => void;
}

const AppStateCtx = createContext<AppState | null>(null);

const collectionLabels: Record<CollectionType, string> = {
  owned: "Owned",
  wishlist: "Wishlist",
  selling: "Selling",
};

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [collections, setCollections] = useLocalStorage<CollectionEntry[]>("ch:collections", []);
  const [favorites, setFavorites] = useLocalStorage<string[]>("ch:favorites", []);
  const [likedPosts, setLikedPosts] = useLocalStorage<string[]>("ch:likedPosts", []);
  const [savedPosts, setSavedPosts] = useLocalStorage<string[]>("ch:savedPosts", []);
  const [darkMode, setDarkMode] = useLocalStorage<boolean>("ch:darkMode", false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [darkMode]);

  const pushToast = useCallback((text: string, tone: ToastMessage["tone"] = "success") => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const isInCollection = useCallback(
    (itemId: string, type: CollectionType) =>
      collections.some((c) => c.itemId === itemId && c.collectionType === type),
    [collections]
  );

  const addToCollection = useCallback(
    (itemId: string, type: CollectionType) => {
      const exists = collections.some((c) => c.itemId === itemId && c.collectionType === type);
      if (exists) {
        pushToast(`Already in your ${collectionLabels[type]} collection`, "info");
        return;
      }
      const item = marketItems.find((i) => i.id === itemId);
      const entry: CollectionEntry = {
        id: `entry-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        itemId,
        collectionType: type,
        dateAdded: new Date().toISOString(),
        estimatedValue: item ? item.price : 0,
      };
      setCollections((prev) => [entry, ...prev]);
      pushToast(`Added to ${collectionLabels[type]}`, "success");
    },
    [collections, setCollections, pushToast]
  );

  const removeFromCollection = useCallback(
    (entryId: string) => {
      setCollections((prev) => prev.filter((c) => c.id !== entryId));
      pushToast("Removed from collection", "info");
    },
    [setCollections, pushToast]
  );

  const moveItem = useCallback(
    (entryId: string, toType: CollectionType) => {
      setCollections((prev) => {
        const entry = prev.find((c) => c.id === entryId);
        if (!entry) return prev;
        const duplicate = prev.some(
          (c) => c.itemId === entry.itemId && c.collectionType === toType && c.id !== entryId
        );
        if (duplicate) {
          pushToast(`That item is already in ${collectionLabels[toType]}`, "info");
          return prev;
        }
        pushToast(`Moved to ${collectionLabels[toType]}`, "success");
        return prev.map((c) => (c.id === entryId ? { ...c, collectionType: toType } : c));
      });
    },
    [setCollections, pushToast]
  );

  const toggleFavorite = useCallback(
    (itemId: string) => {
      setFavorites((prev) => {
        const has = prev.includes(itemId);
        pushToast(has ? "Removed from favorites" : "Added to favorites", "success");
        return has ? prev.filter((id) => id !== itemId) : [...prev, itemId];
      });
    },
    [setFavorites, pushToast]
  );

  const toggleLike = useCallback(
    (postId: string) => {
      setLikedPosts((prev) =>
        prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
      );
    },
    [setLikedPosts]
  );

  const toggleSavePost = useCallback(
    (postId: string) => {
      setSavedPosts((prev) => {
        const has = prev.includes(postId);
        pushToast(has ? "Removed from saved posts" : "Post saved", "success");
        return has ? prev.filter((id) => id !== postId) : [...prev, postId];
      });
    },
    [setSavedPosts, pushToast]
  );

  const toggleDarkMode = useCallback(() => setDarkMode((prev) => !prev), [setDarkMode]);

  const value = useMemo<AppState>(
    () => ({
      collections,
      favorites,
      likedPosts,
      savedPosts,
      darkMode,
      toasts,
      isInCollection,
      addToCollection,
      removeFromCollection,
      moveItem,
      toggleFavorite,
      toggleLike,
      toggleSavePost,
      toggleDarkMode,
      pushToast,
      dismissToast,
    }),
    [
      collections,
      favorites,
      likedPosts,
      savedPosts,
      darkMode,
      toasts,
      isInCollection,
      addToCollection,
      removeFromCollection,
      moveItem,
      toggleFavorite,
      toggleLike,
      toggleSavePost,
      toggleDarkMode,
      pushToast,
      dismissToast,
    ]
  );

  return <AppStateCtx.Provider value={value}>{children}</AppStateCtx.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateCtx);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
