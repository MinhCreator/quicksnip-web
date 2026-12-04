"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateProfile(formData) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");

  await db.user.update({
    where: { email: session.user.email },
    data: { name: formData.get("name") },
  });

  revalidatePath("/dashboard");
}
