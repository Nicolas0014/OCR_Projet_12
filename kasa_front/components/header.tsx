import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "@/components/mobile-menu";
import { ROUTES } from "@/lib/routes";

/**
 * Lien qui passe en gras au survol. La version grasse est superposée au texte
 * normal, qui garde sa largeur : les liens voisins ne bougent pas.
 */
function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group relative whitespace-nowrap">
      <span className="group-hover:opacity-0">{label}</span>
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 font-bold text-primary opacity-0 group-hover:opacity-100"
      >
        {label}
      </span>
    </Link>
  );
}

/** Lien réduit à une icône de 16 px ; sa zone cliquable en fait 32. */
function IconLink(props: {
  href: string;
  label: string;
  icon: string;
  width: number;
  height: number;
}) {
  return (
    <Link href={props.href} className="-m-2 p-2">
      <span className="flex size-4 items-center justify-center">
        <Image
          src={props.icon}
          alt={props.label}
          width={props.width}
          height={props.height}
          loading="eager"
        />
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="lg:pt-10">
      <div className="flex items-center justify-between bg-white p-4 lg:hidden">
        <Link href={ROUTES.home}>
          <Image
            src="/icons/logo-picto.svg"
            alt="Kasa, accueil"
            width={46.042}
            height={53.362}
            loading="eager"
          />
        </Link>
        <MobileMenu />
      </div>

      <nav
        aria-label="Navigation principale"
        className="mx-auto hidden h-14 w-[782px] items-center justify-between rounded-[10px] bg-white px-[100px] shadow-header lg:flex"
      >
        <div className="flex gap-7">
          <NavLink href={ROUTES.home} label="Accueil" />
          <NavLink href={ROUTES.about} label="À propos" />
        </div>
        <Link href={ROUTES.home}>
          <Image
            src="/icons/logo-kasa.svg"
            alt="Kasa, accueil"
            width={113.285}
            height={40.054}
            loading="eager"
          />
        </Link>
        <div className="flex items-center gap-7">
          <Link
            href={ROUTES.addProperty}
            className="whitespace-nowrap text-primary"
          >
            +Ajouter un logement
          </Link>
          <div className="flex w-15 items-center justify-center gap-2">
            <IconLink
              href={ROUTES.favorites}
              label="Favoris"
              icon="/icons/coeur.svg"
              width={10.6}
              height={9.916}
            />
            {/* Trait horizontal de 5 px dans le fichier, pivoté ici ; il n'occupe pas de largeur. */}
            <Image
              src="/icons/separateur.svg"
              alt=""
              width={5}
              height={1}
              loading="eager"
              className="-mx-[2.5px] rotate-90"
            />
            <IconLink
              href={ROUTES.messages}
              label="Messagerie"
              icon="/icons/message.svg"
              width={16}
              height={16}
            />
          </div>
        </div>
      </nav>
    </header>
  );
}
