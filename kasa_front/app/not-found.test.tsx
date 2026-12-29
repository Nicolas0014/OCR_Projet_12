import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import NotFound from "@/app/not-found";

test("la page 404 explique l'erreur et propose deux destinations", () => {
  render(<NotFound />);

  expect(
    screen.getByRole("heading", { level: 1, name: "404" }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(
      "Il semble que la page que vous cherchez ait pris des vacances… ou n’ait jamais existé.",
    ),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Accueil" })).toHaveAttribute(
    "href",
    "/",
  );
  expect(screen.getByRole("link", { name: "Logements" })).toHaveAttribute(
    "href",
    "/#logements",
  );
});
