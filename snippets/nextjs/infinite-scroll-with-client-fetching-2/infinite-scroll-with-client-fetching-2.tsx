// app/posts/PostListWithLoadMore.tsx — Client Component
"use client";

import { useState } from "react";

export default function PostListWithLoadMore({ initialPosts }) {
  const [posts, setPosts] = useState(initialPosts.data);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialPosts.meta.hasNext);

  const loadMore = async () => {
    setLoading(true);
    const nextPage = page + 1;
    const res = await fetch(`/api/posts?page=${nextPage}`).then((r) =>
      r.json(),
    );
    setPosts((prev) => [...prev, ...res.data]);
    setPage(nextPage);
    setHasMore(res.meta.hasNext);
    setLoading(false);
  };

  return (
    <div>
      {posts.map((post) => (
        <div key={post.id}>{post.title}</div>
      ))}
      {hasMore && (
        <button onClick={loadMore} disabled={loading}>
          {loading ? "Loading..." : "Load more"}
        </button>
      )}
    </div>
  );
}
