// app/components/LikeButton.tsx
"use client";

import { toggleLike } from "@/app/actions";

export default function LikeButton({ postId, userId, initialLiked }) {
  const [liked, setLiked] = useState(initialLiked);

  const handleClick = async () => {
    setLiked(!liked); // optimistic update
    await toggleLike(postId, userId);
  };

  return <button onClick={handleClick}>{liked ? "Unlike" : "Like"}</button>;
}
