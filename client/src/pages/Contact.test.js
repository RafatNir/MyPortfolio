import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { describe, it, expect, vi, afterEach } from "vitest";
import Contact from "./Contact";

function renderContact() {
  return render(
    <MemoryRouter initialEntries={["/contact"]}>
      <Routes>
        <Route path="/" element={<p>Home page</p>} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </MemoryRouter>
  );
}

function fillForm() {
  fireEvent.change(screen.getByLabelText("First name"), { target: { value: "Rafat" } });
  fireEvent.change(screen.getByLabelText("Last name"), { target: { value: "Islam" } });
  fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "4165551234" } });
  fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "rafat@example.com" } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello there" } });
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Contact page", () => {
  it("renders the heading and all form fields", () => {
    renderContact();
    expect(screen.getByRole("heading", { level: 1, name: /start a conversation/i })).toBeInTheDocument();
    ["First name", "Last name", "Phone number", "Email address", "Message"].forEach((label) =>
      expect(screen.getByLabelText(label)).toBeInTheDocument()
    );
  });

  it("posts the form to /api/contacts and redirects Home on success", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 201,
      json: async () => ({ message: "ok" }),
    });
    vi.stubGlobal("fetch", fetchMock);

    renderContact();
    fillForm();
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText("Home page")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/api\/contacts$/);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({
      firstname: "Rafat",
      lastname: "Islam",
      email: "rafat@example.com",
    });
  });
});