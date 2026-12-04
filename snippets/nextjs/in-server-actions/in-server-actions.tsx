"use server";
import { redirect } from "next/navigation";

export async function submitForm(formData) {
  // ... save to DB
  redirect("/success");
}
