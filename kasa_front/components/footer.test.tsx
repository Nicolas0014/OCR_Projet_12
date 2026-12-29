import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { Footer } from "@/components/footer";

test("le pied de page affiche le logo et la mention de droits", () => {
  render(<Footer />);
  const footer = within(screen.getByRole("contentinfo"));

  expect(footer.getByRole("img", { name: "Kasa" })).toBeInTheDocument();
  expect(
    footer.getByText("© 2025 Kasa. All rights reserved"),
  ).toBeInTheDocument();
});
