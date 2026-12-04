// app/@modal/(.)photo/[id]/page.tsx — intercepts /photo/123 for modal
"use client";

import { useRouter } from "next/navigation";

export default function PhotoModal({ params }) {
  const router = useRouter();

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={() => router.back()}
    >
      <div
        style={{ background: "#fff", padding: 24, borderRadius: 8 }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Photo {params.id}</h2>
        <img src={`/photos/${params.id}`} alt="" />
      </div>
    </div>
  );
}
