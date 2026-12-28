import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import { setReducedMotion } from "../test/setup";
import App from "../App";

describe("PageTransition", () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
    window.history.pushState({}, "", "/");
  });
  afterEach(() => window.history.pushState({}, "", "/"));

  const irANosotros = () =>
    fireEvent.click(within(screen.getByRole("navigation", { name: "Principal" })).getByRole("link", { name: "Nosotros" }));

  it("does not cover the screen on first load", () => {
    render(<App />);
    const [a, b] = screen.getByTestId("piezas-transicion").children;
    expect(a.style.transform).toContain("-101%");
    expect(b.style.transform).toContain("101%");
  });

  it("keeps the old page until the pieces close, then shows the new one from the top", async () => {
    render(<App />);
    irANosotros();
    expect(screen.queryByText(/somos codemaster, de los mochis/i)).not.toBeInTheDocument();
    expect(window.scrollTo).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.getByText(/somos codemaster, de los mochis/i)).toBeInTheDocument(), { timeout: 3000 });
    expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
  });

  it("uses no moving pieces under reduced motion", async () => {
    act(() => setReducedMotion(true));
    render(<App />);
    expect(screen.queryByTestId("piezas-transicion")).not.toBeInTheDocument();
    irANosotros();
    await waitFor(() => expect(screen.getByText(/somos codemaster, de los mochis/i)).toBeInTheDocument(), { timeout: 3000 });
  });
});
