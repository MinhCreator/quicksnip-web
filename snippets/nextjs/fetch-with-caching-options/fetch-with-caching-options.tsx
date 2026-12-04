// Next.js 15: fetch is NOT cached by default — opt in explicitly

// Static data (cached until redeploy)
const data = await fetch("https://api.example.com/data", {
  cache: "force-cache",
});

// Revalidate every 60 seconds (ISR)
const data = await fetch("https://api.example.com/data", {
  next: { revalidate: 60 },
});

// Dynamic data (no cache)
const data = await fetch("https://api.example.com/data", {
  cache: "no-store",
});

// On-demand revalidation with tags
const data = await fetch("https://api.example.com/data", {
  next: { tags: ["products"] },
});
// Later: revalidateTag('products') in a Server Action
