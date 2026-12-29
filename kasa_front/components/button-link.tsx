import Link from "next/link";
import type { ComponentProps } from "react";

/** Lien présenté comme un bouton d'action. */
export function ButtonLink({
  className = "",
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`inline-block rounded-[10px] bg-primary px-8 py-2 text-center font-medium text-white hover:bg-primary-dark focus-visible:bg-primary-dark ${className}`}
      {...props}
    />
  );
}
