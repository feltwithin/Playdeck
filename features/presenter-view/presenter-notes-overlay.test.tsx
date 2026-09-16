import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PresenterNotesOverlay } from "./presenter-notes-overlay";

describe("PresenterNotesOverlay", () => {
  it("renders the current slide notes as plain text", () => {
    render(
      <PresenterNotesOverlay
        notes="Secret one"
        slideLabel="Slide 1 / 5"
        onClose={() => {}}
      />,
    );
    expect(screen.getByRole("dialog", { name: /speaker notes/i })).toBeInTheDocument();
    expect(screen.getByText("Secret one")).toBeInTheDocument();
  });

  it("shows the ::: notes hint when the slide has no notes", () => {
    render(
      <PresenterNotesOverlay notes={null} slideLabel="Slide 3 / 5" onClose={() => {}} />,
    );
    expect(screen.getByText(/no speaker notes/i)).toBeInTheDocument();
    expect(screen.getAllByText(/::: notes/i).length).toBeGreaterThan(0);
  });

  it("close button calls onClose", () => {
    const onClose = vi.fn();
    render(
      <PresenterNotesOverlay notes="Secret" slideLabel="Slide 1 / 5" onClose={onClose} />,
    );
    fireEvent.click(screen.getByRole("button", { name: /hide notes/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
