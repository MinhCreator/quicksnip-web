"use server";

import { revalidatePath, revalidateTag } from "next/cache";

export async function updateProduct(formData) {
  // ... update DB

  // Revalidate a specific path
  revalidatePath("/products");

  // Or revalidate by tag (for fetch with next: { tags: ['products'] })
  revalidateTag("products");
}
