// ✅ Public (exposed to client): prefix with NEXT_PUBLIC_
// NEXT_PUBLIC_API_URL=https://api.example.com
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// ✅ Private (server-only, never exposed to client)
// DATABASE_URL=postgresql://...
// Only accessible in Server Components, Route Handlers, Server Actions
import { db } from "@/lib/db";

// ✅ Protect secrets with 'server-only' package
// lib/secrets.ts
import "server-only";

export const apiKey = process.env.INTERNAL_API_KEY;
// If imported in a Client Component, this will fail at build time
