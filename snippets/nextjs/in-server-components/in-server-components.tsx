import { redirect } from "next/navigation";

export default async function OldPage() {
  redirect("/new-page");
}
