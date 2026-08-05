import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Heart, MessageCircle, Bookmark } from "lucide-react";
import { communityPosts } from "../data/posts";
import { communityUsers } from "../data/people";
import { mockFetch } from "../lib/mockApi";
import { LazyImage } from "../components/common/LazyImage";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";
import { itemImageUrl, avatarUrl } from "../lib/image";
import { useAppState } from "../context/AppStateContext";
import type { CommunityPost } from "../types";

export function PostDetailPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"loading" | "success" | "error" | "not-found">("loading");
  const [post, setPost] = useState<CommunityPost | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const { likedPosts, savedPosts, toggleLike, toggleSavePost } = useAppState();

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    const found = communityPosts.find((p) => p.id === postId) ?? null;
    if (!found) {
      setStatus("not-found");
      return;
    }
    mockFetch(found)
      .then((data) => {
        if (cancelled) return;
        setPost(data);
        setStatus("success");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [postId, reloadKey]);

  if (status === "loading") return <div className="skeleton h-96 w-full rounded-lg" />;

  if (status === "not-found") {
    return (
      <EmptyState
        title="Post not found"
        description="This post may have been removed."
        action={{ label: "Back to feed", onClick: () => navigate("/community") }}
      />
    );
  }

  if (status === "error") {
    return <ErrorState onRetry={() => setReloadKey((k) => k + 1)} message="We couldn't load this post." />;
  }

  if (!post) return null;

  const user = communityUsers.find((u) => u.id === post.userId);
  const isLiked = likedPosts.includes(post.id);
  const isSaved = savedPosts.includes(post.id);
  const displayLikes = post.likes + (isLiked ? 1 : 0);

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      <Link to="/community" className="flex w-fit items-center gap-1 text-sm text-sage-500 hover:text-ink-900 dark:hover:text-parchment-100">
        <ArrowLeft size={15} /> Back to feed
      </Link>

      <div className="overflow-hidden rounded-lg border border-parchment-300 dark:border-ledger-700">
        <div className="flex items-center gap-2 p-3">
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full">
            <LazyImage src={avatarUrl(user?.avatarSeed ?? "unknown")} alt={user?.name ?? "Collector"} className="h-full w-full" />
          </div>
          <div>
            <p className="text-sm font-medium text-ink-900 dark:text-parchment-100">{user?.name ?? "Collector"}</p>
            <p className="text-xs text-sage-500">{post.itemCategory}</p>
          </div>
        </div>

        <div className="aspect-[4/3]">
          <LazyImage src={itemImageUrl(post.imageSeed, post.imageBroken)} alt={post.caption} className="h-full w-full" />
        </div>

        <div className="space-y-3 p-4">
          <p className="text-sm leading-relaxed text-ink-900 dark:text-parchment-100">{post.caption}</p>
          <div className="flex items-center justify-between border-t border-parchment-300 pt-3 dark:border-ledger-700">
            <div className="flex items-center gap-4">
              <button
                onClick={() => toggleLike(post.id)}
                aria-pressed={isLiked}
                aria-label={isLiked ? "Unlike post" : "Like post"}
                className={`flex items-center gap-1.5 text-sm transition ${isLiked ? "text-burgundy-500" : "text-sage-500 hover:text-burgundy-500"}`}
              >
                <Heart size={17} fill={isLiked ? "currentColor" : "none"} /> {displayLikes}
              </button>
              <span className="flex items-center gap-1.5 text-sm text-sage-500">
                <MessageCircle size={17} /> {post.comments}
              </span>
            </div>
            <button
              onClick={() => toggleSavePost(post.id)}
              aria-pressed={isSaved}
              aria-label={isSaved ? "Remove saved post" : "Save post"}
              className={`transition ${isSaved ? "text-brass-500" : "text-sage-500 hover:text-brass-500"}`}
            >
              <Bookmark size={18} fill={isSaved ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
