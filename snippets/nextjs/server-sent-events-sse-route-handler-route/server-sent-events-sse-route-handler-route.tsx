// app/api/events/route.ts
import { NextRequest } from "next/server";

export async function GET(request) {
  const stream = new ReadableStream({
    start(controller) {
      // Send initial data
      controller.enqueue(`data: ${JSON.stringify({ connected: true })}\n\n`);

      const interval = setInterval(() => {
        controller.enqueue(`data: ${JSON.stringify({ time: Date.now() })}\n\n`);
      }, 1000);

      request.signal.addEventListener("abort", () => {
        clearInterval(interval);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
