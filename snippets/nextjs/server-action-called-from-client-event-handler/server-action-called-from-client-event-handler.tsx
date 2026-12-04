// app/actions.ts
"use server";

import { revalidatePath } from "next/cache";

export async function toggleLike(postId, userId) {
  const existing = await db.like.findUnique({
    where: { postId_userId: { postId, userId } },
  });

  if (existing) {
    await db.like.delete({ where: { id: existing.id } });
  } else {
    await db.like.create({ data: { postId, userId } });
  }

  revalidatePath(`/posts/${postId}`);
}
