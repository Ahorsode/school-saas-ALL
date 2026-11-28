import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home placeholder page", () => {
  it("shows the product name", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { level: 1, name: "School SaaS" }),
    ).toBeInTheDocument();
  });

  it("shows sign-in as not yet available", () => {
    render(<Home />);
    expect(
      screen.getByRole("button", { name: /sign in/i }),
    ).toBeDisabled();
  });
});
