import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Home from "@/app/page";

test("l'accueil affiche le titre Kasa", () => {
  render(<Home />);

  expect(
    screen.getByRole("heading", { level: 1, name: "Kasa" }),
  ).toBeInTheDocument();
});
