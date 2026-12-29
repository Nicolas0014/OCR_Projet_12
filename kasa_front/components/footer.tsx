import Image from "next/image";

export function Footer() {
  return (
    // La bordure est une ombre interne : elle n'ajoute pas de hauteur.
    <footer className="flex items-center justify-between bg-white px-10 py-2 shadow-[inset_0_1px_0_var(--color-gray-light)]">
      <Image
        src="/icons/logo-picto.svg"
        alt="Kasa"
        width={46.042}
        height={53.362}
      />
      <p lang="en" className="text-xs font-medium text-gray-dark">
        © 2025 Kasa. All rights reserved
      </p>
    </footer>
  );
}
