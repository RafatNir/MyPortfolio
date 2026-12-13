import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import App from "./App";

afterEach(() => {
  cleanup();
  window.history.pushState({}, "", "/");
});

describe("Portfolio App", () => {
  it("renders the footer on every page", async () => {
    render(<App />);
    expect(await screen.findByText("Rafat Islam")).toBeInTheDocument();
    expect(screen.getByText("Built with React")).toBeInTheDocument();
  });

  it("renders a main content area with at least one heading on the home page", async () => {
    render(<App />);
    const headings = await screen.findAllByRole("heading");
    expect(headings.length).toBeGreaterThan(0);
    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it("navbar links point to all six pages", () => {
    const { container } = render(<App />);
    ["/", "/about", "/projects", "/education", "/services", "/contact"].forEach(
      (path) => {
        expect(container.querySelector(`a[href="${path}"]`)).not.toBeNull();
      }
    );
  });

  it("renders the contact page at /contact", async () => {
    window.history.pushState({}, "", "/contact");
    const { container } = render(<App />);
    expect(await screen.findByRole("main")).toBeInTheDocument();
    // Contact is lazy-loaded, so wait for its form to appear
    expect(await screen.findByLabelText("First name")).toBeInTheDocument();
    expect(container.querySelector("form")).not.toBeNull();
  });

  it("renders the portfolio navigation", () => {
    render(<App />);
    expect(screen.getByRole("navigation", { name: /main navigation/i })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /about/i })[0]).toBeInTheDocument();
  });
});