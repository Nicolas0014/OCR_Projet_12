import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { Header } from "@/components/header";

test.each([
  ["Accueil", "/"],
  ["À propos", "/a-propos"],
  ["Kasa, accueil", "/"],
  ["+Ajouter un logement", "/ajouter-un-logement"],
  ["Favoris", "/favoris"],
  ["Messagerie", "/messagerie"],
])("le lien « %s » de l'en-tête mène à %s", (name, href) => {
  render(<Header />);
  const nav = screen.getByRole("navigation", { name: "Navigation principale" });

  expect(within(nav).getByRole("link", { name })).toHaveAttribute("href", href);
});
