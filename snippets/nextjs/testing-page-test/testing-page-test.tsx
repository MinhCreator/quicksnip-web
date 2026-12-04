// __tests__/page.test.tsx
import { render, screen } from "@testing-library/react";
import Page from "@/app/page";

// Mock fetch globally
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve([{ id: 1, name: "Test Product" }]),
  }),
);

describe("Products Page", () => {
  it("renders products", async () => {
    const PageComponent = await Page();
    render(PageComponent);

    expect(screen.getByText("Test Product")).toBeInTheDocument();
  });
});
