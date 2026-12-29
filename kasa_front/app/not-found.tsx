import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <div className="m-auto w-full max-w-[390px] px-6 py-10 text-center">
      <h1 className="text-8xl font-black text-primary">404</h1>
      <p>
        Il semble que la page que vous cherchez ait pris des vacances… ou n’ait
        jamais existé.
      </p>
      <div className="mt-10 flex min-h-[120px] flex-col items-center gap-3.5">
        <ButtonLink href={ROUTES.home} className="w-[200px]">
          Accueil
        </ButtonLink>
        <ButtonLink href={ROUTES.properties} className="w-[200px]">
          Logements
        </ButtonLink>
      </div>
    </div>
  );
}
