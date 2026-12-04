// __tests__/api.test.ts
import { GET } from "@/app/api/users/route";
import { NextRequest } from "next/server";

describe("GET /api/users", () => {
  it("returns users list", async () => {
    const request = new NextRequest(new URL("http://localhost/api/users"));
    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
  });
});
