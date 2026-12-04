// app/actions.ts
"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";

export async function createPost(prevState, formData) {
  const title = formData.get("title");
  const content = formData.get("content");

  if (!title || title.length < 3) {
    return { error: "Title must be at least 3 characters" };
  }

  await db.post.create({ data: { title, content } });

  revalidatePath("/blog");
  return { success: true };
}
