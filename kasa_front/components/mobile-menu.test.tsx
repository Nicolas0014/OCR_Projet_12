import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { MobileMenu } from "@/components/mobile-menu";

const desktopQuery = new EventTarget();

/**
 * jsdom ne fournit ni `showModal()` ni `matchMedia()` : ce remplacement minimal
 * ouvre, ferme et réagit à Échap. Le vrai blocage de la page derrière le menu
 * est vérifié dans un navigateur (e2e/menu-mobile.spec.ts).
 */
beforeEach(() => {
  HTMLDialogElement.prototype.showModal = vi.fn(function (
    this: HTMLDialogElement,
  ) {
    this.open = true;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") this.close();
    };
    document.addEventListener("keydown", onKeyDown);
    this.addEventListener(
      "close",
      () => document.removeEventListener("keydown", onKeyDown),
      { once: true },
    );
  });
  HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
    if (!this.open) return;
    this.open = false;
    this.dispatchEvent(new Event("close"));
  });
  vi.stubGlobal("matchMedia", () => desktopQuery);
  // jsdom ne sait pas changer de page : la navigation des liens est neutralisée.
  document.addEventListener("click", preventNavigation);
});

afterEach(() => {
  document.removeEventListener("click", preventNavigation);
  vi.unstubAllGlobals();
});

function preventNavigation(event: Event) {
  event.preventDefault();
}

function getOpenButton() {
  return screen.getByRole("button", { name: "Ouvrir le menu" });
}

async function openMenu() {
  const user = userEvent.setup();
  render(<MobileMenu />);
  await user.click(getOpenButton());
  return { user, menu: within(screen.getByRole("dialog", { name: "Menu" })) };
}

function expectClosed() {
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(getOpenButton()).toHaveAttribute("aria-expanded", "false");
  expect(getOpenButton()).toHaveFocus();
}

test("le menu est fermé au départ", () => {
  render(<MobileMenu />);

  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(getOpenButton()).toHaveAttribute("aria-expanded", "false");
});

test("le bouton ouvre le menu en fenêtre modale et annonce son état", async () => {
  await openMenu();

  expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledOnce();
  expect(getOpenButton()).toHaveAttribute("aria-expanded", "true");
});

test.each([
  ["Accueil", "/"],
  ["À propos", "/a-propos"],
  ["Messagerie", "/messagerie"],
  ["Favoris", "/favoris"],
  ["Ajouter un logement", "/ajouter-un-logement"],
])("le lien « %s » mène à %s et ferme le menu", async (name, href) => {
  const { user, menu } = await openMenu();
  const link = menu.getByRole("link", { name });

  expect(link).toHaveAttribute("href", href);
  await user.click(link);
  expectClosed();
});

test("le bouton de fermeture ferme le menu et rend le focus", async () => {
  const { user, menu } = await openMenu();

  await user.click(menu.getByRole("button", { name: "Fermer le menu" }));

  expectClosed();
});

test("Échap ferme le menu et rend le focus", async () => {
  const { user } = await openMenu();

  await user.keyboard("{Escape}");

  expectClosed();
});

test("le passage à la largeur ordinateur ferme le menu", async () => {
  await openMenu();

  act(() => {
    desktopQuery.dispatchEvent(new Event("change"));
  });

  expectClosed();
});
