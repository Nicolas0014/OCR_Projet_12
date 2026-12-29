"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/button-link";
import { ROUTES } from "@/lib/routes";

const LINKS = [
  { href: ROUTES.home, label: "Accueil" },
  { href: ROUTES.about, label: "À propos" },
  { href: ROUTES.messages, label: "Messagerie" },
  { href: ROUTES.favorites, label: "Favoris" },
];

/**
 * Menu plein écran, sous 1024 px. `showModal()` confie au navigateur la
 * fermeture par Échap et le blocage de la page située derrière.
 */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  function open() {
    dialogRef.current?.showModal();
    setIsOpen(true);
  }

  function close() {
    dialogRef.current?.close();
  }

  // Appelé pour toute fermeture, Échap compris.
  function handleClose() {
    setIsOpen(false);
    openButtonRef.current?.focus();
  }

  // Masqué par le CSS à partir de 1024 px, un menu resté ouvert bloquerait la page.
  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    desktop.addEventListener("change", close);
    // Bouton Précédent du navigateur : la page change sans clic sur un lien.
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={openButtonRef}
        type="button"
        aria-label="Ouvrir le menu"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="menu-mobile"
        onClick={open}
        className="cursor-pointer"
      >
        <Image
          src="/icons/menu-ouvrir.svg"
          alt=""
          width={45.881}
          height={45.881}
          loading="eager"
        />
      </button>

      <dialog
        ref={dialogRef}
        id="menu-mobile"
        aria-label="Menu"
        onClose={handleClose}
        className="h-dvh max-h-none w-full max-w-none bg-white p-4 text-black lg:hidden"
      >
        <div className="flex items-start justify-between">
          <Link href={ROUTES.home} onClick={close}>
            <Image
              src="/icons/logo-picto.svg"
              alt="Kasa, accueil"
              width={46.042}
              height={53.362}
            />
          </Link>
          <button
            type="button"
            aria-label="Fermer le menu"
            onClick={close}
            className="cursor-pointer"
          >
            <Image
              src="/icons/menu-fermer.svg"
              alt=""
              width={45.881}
              height={45.881}
            />
          </button>
        </div>

        <nav aria-label="Menu mobile" className="my-10">
          <ul className="flex flex-col gap-14">
            {LINKS.map(({ href, label }) => (
              // Le trait est centré dans l'espace de 2 x 28 px qui suit le lien.
              <li
                key={href}
                className="relative text-2xl not-last:after:absolute not-last:after:inset-x-0 not-last:after:top-[calc(100%+1.75rem)] not-last:after:border-t not-last:after:border-gray-light"
              >
                <Link href={href} onClick={close} className="block">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink href={ROUTES.addProperty} onClick={close}>
          Ajouter un logement
        </ButtonLink>
      </dialog>
    </>
  );
}
