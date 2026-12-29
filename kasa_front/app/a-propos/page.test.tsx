import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import AboutPage from "@/app/a-propos/page";

test("la page À propos affiche ses titres et ses textes", () => {
  render(<AboutPage />);

  expect(
    screen.getByRole("heading", { level: 1, name: "À propos" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", {
      level: 2,
      name: "Notre mission est simple :",
    }),
  ).toBeInTheDocument();
  for (const text of [
    "Chez Kasa, nous croyons que chaque voyage mérite un lieu unique où se sentir bien.",
    "Depuis notre création, nous mettons en relation des voyageurs en quête d’authenticité avec des hôtes passionnés qui aiment partager leur région et leurs bonnes adresses.",
    "Que vous cherchiez un appartement cosy en centre-ville, une maison en bord de mer ou un chalet à la montagne, Kasa vous accompagne pour que chaque séjour devienne un souvenir inoubliable.",
  ]) {
    expect(screen.getByText(text)).toBeInTheDocument();
  }
});

test("la mission est une liste numérotée de trois points", () => {
  render(<AboutPage />);

  expect(screen.getByRole("list").tagName).toBe("OL");
  expect(
    screen.getAllByRole("listitem").map((item) => item.textContent),
  ).toEqual([
    "Offrir une plateforme fiable et simple d’utilisation",
    "Proposer des hébergements variés et de qualité",
    "Favoriser des échanges humains et chaleureux entre hôtes et voyageurs",
  ]);
});

test("les deux photos ont un texte alternatif", () => {
  render(<AboutPage />);

  expect(screen.getAllByRole("img", { name: /^Maison/ })).toHaveLength(2);
});
