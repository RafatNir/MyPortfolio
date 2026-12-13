import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import Home from "./Home";

describe("Home page", () => {
  it("shows the main headline", () => {
    render(<MemoryRouter><Home /></MemoryRouter>);
    expect(
      screen.getByRole("heading", { level: 1, name: /thoughtful digital work/i })
    ).toBeInTheDocument();
  });

  it("links to the About and Projects pages", () => {
    render(<MemoryRouter><Home /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Meet me" })).toHaveAttribute("href", "/about");
    expect(screen.getByRole("link", { name: "View projects" })).toHaveAttribute("href", "/projects");
  });

  it("shows the portrait with alt text", () => {
    render(<MemoryRouter><Home /></MemoryRouter>);
    expect(screen.getByAltText("Portrait of Rafat Islam")).toBeInTheDocument();
  });
});