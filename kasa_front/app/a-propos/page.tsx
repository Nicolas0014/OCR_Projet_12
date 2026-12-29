import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Kasa met en relation des voyageurs en quête d’authenticité avec des hôtes passionnés.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col pt-10 pb-30 lg:pb-10">
      <div className="mx-auto max-w-[790px] px-6 text-center">
        <h1 className="mb-2 text-3xl font-bold text-primary">À propos</h1>
        <p className="mb-5">
          Chez Kasa, nous croyons que chaque voyage mérite un lieu unique où se
          sentir bien.
        </p>
        <p>
          Depuis notre création, nous mettons en relation des voyageurs en quête
          d’authenticité avec des hôtes passionnés qui aiment partager leur
          région et leurs bonnes adresses.
        </p>
      </div>

      {/* Le cadre recadre l’image. Dans la maquette, les images de 458 px y commencent à -0,36 px. */}
      <div className="mx-auto mt-10 w-full max-w-[1163px] px-6">
        <div className="flex h-[458px] items-center overflow-hidden rounded-[20px]">
          <Image
            src="/images/maison-bois.jpg"
            alt="Maison en bois entourée d’arbres, éclairée par le soleil couchant"
            width={2400}
            height={1350}
            sizes="(min-width: 48rem) 1152px, 814px"
            preload
            className="relative -top-[0.36px] h-full w-full shrink-0 object-cover md:top-0 md:h-[648px]"
          />
        </div>
      </div>

      <section
        aria-labelledby="mission"
        className="mx-auto mt-[51px] grid w-full max-w-[1148px] gap-4 px-4 lg:mt-10 lg:max-w-[1164px] lg:grid-cols-[1fr_494px] lg:grid-rows-[1fr_auto_auto_1fr] lg:px-6"
      >
        <div className="lg:row-start-2">
          <h2 id="mission" className="mb-4 text-lg font-bold text-primary">
            Notre mission est simple :
          </h2>
          <ol className="list-decimal space-y-5 pl-[21px]">
            <li>Offrir une plateforme fiable et simple d’utilisation</li>
            <li>Proposer des hébergements variés et de qualité</li>
            <li>
              Favoriser des échanges humains et chaleureux entre hôtes et
              voyageurs
            </li>
          </ol>
        </div>
        <div className="flex h-[458px] items-center justify-center overflow-hidden rounded-[20px] lg:col-start-2 lg:row-span-4 lg:row-start-1">
          <Image
            src="/images/maison-pignon.jpg"
            alt="Maison à pignon vitré et cheminée en pierre, fenêtres éclairées au crépuscule"
            width={2400}
            height={1600}
            sizes="(min-width: 64rem) 814px, (min-width: 53rem) 100vw, 814px"
            className="relative -top-[0.36px] h-full w-[814px] max-w-none min-w-full shrink-0 object-cover"
          />
        </div>
        <p className="text-lg font-medium text-primary lg:col-start-1 lg:row-start-3">
          Que vous cherchiez un appartement cosy en centre-ville, une maison en
          bord de mer ou un chalet à la montagne, Kasa vous accompagne pour que
          chaque séjour devienne un souvenir inoubliable.
        </p>
      </section>
    </div>
  );
}
