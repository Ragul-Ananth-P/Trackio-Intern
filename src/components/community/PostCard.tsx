import { Link } from "react-router-dom";
import { Heart, MessageCircle, Bookmark } from "lucide-react";
import type { CommunityPost, CommunityUser } from "../../types";
import { LazyImage } from "../common/LazyImage";
import { itemImageUrl, avatarUrl } from "../../lib/image";
import { useAppState } from "../../context/AppStateContext";

interface PostCardProps {
  post: CommunityPost;
  user?: CommunityUser;
}

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

export function PostCard({ post, user }: PostCardProps) {
  const { likedPosts, savedPosts, toggleLike, toggleSavePost } = useAppState();
  const isLiked = likedPosts.includes(post.id);
  const isSaved = savedPosts.includes(post.id);
  const displayLikes = post.likes + (isLiked ? 1 : 0);

  return (
    <article className="overflow-hidden rounded-lg border border-parchment-300 bg-parchment-50 dark:border-ledger-700 dark:bg-ledger-900">
      <Link to={`/community/${post.id}`} className="flex items-center gap-2 p-3">
        <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full">
          <LazyImage src={avatarUrl(user?.avatarSeed ?? "unknown")} alt={user?.name ?? "Collector"} className="h-full w-full" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-ink-900 dark:text-parchment-100">{user?.name ?? "Collector"}</p>
          <p className="text-[11px] text-sage-500">{post.itemCategory} · {timeAgo(post.createdAt)}</p>
        </div>
      </Link>

      <Link to={`/community/${post.id}`} className="block aspect-[4/3]">
        <LazyImage src={itemImageUrl(post.imageSeed, post.imageBroken)} alt={post.caption} className="h-full w-full" />
      </Link>

      <div className="space-y-2 p-3">
        <p className="text-sm text-ink-900 dark:text-parchment-100">{post.caption}</p>
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleLike(post.id)}
              aria-pressed={isLiked}
              aria-label={isLiked ? "Unlike post" : "Like post"}
              className={`flex items-center gap-1 text-xs transition ${
                isLiked ? "text-burgundy-500" : "text-sage-500 hover:text-burgundy-500"
              }`}
            >
              <Heart size={15} fill={isLiked ? "currentColor" : "none"} />
              {displayLikes}
            </button>
            <span className="flex items-center gap-1 text-xs text-sage-500">
              <MessageCircle size={15} />
              {post.comments}
            </span>
          </div>
          <button
            onClick={() => toggleSavePost(post.id)}
            aria-pressed={isSaved}
            aria-label={isSaved ? "Remove saved post" : "Save post"}
            className={`transition ${isSaved ? "text-brass-500" : "text-sage-500 hover:text-brass-500"}`}
          >
            <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </article>
  );
}
