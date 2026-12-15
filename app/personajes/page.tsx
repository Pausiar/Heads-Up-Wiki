import type { Metadata } from "next";
import { PageShell, PageHeader, SectionHeading, Tag, RelatedLink } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Personajes",
  description: "Los excursionistas de HEADS UP! y su versión fantasma: qué puede hacer cada uno.",
  alternates: { canonical: "/personajes" },
};

const hiker = [
  "Se juega en primera persona.",
  "Anda, corre (con estamina), salta y se agacha.",
  "Coge, suelta y lanza objetos; lleva dos huecos de inventario.",
  "Empuja y abofetea a los compañeros, sin hacerles daño.",
  "Su voz se oye por proximidad, y los monstruos también la oyen.",
];

const ghost = [
  "Se convierte en fantasma el jugador que muere; pasa a tercera persona.",
  "Puede hablar y todo el mundo lo oye, pero El Orejas no lo detecta.",
  "Puede coger y lanzar objetos pequeños, y esos objetos afectan a todos.",
  "No usa inventario ni fogatas.",
  "Vuelve a la vida si un superviviente hace el ritual de la fogata.",
];

export default function CharactersPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Quién eres en el bosque"
        title="Personajes"
        subtitle="Un grupo de excursionistas con la furgoneta averiada. Cuando uno cae, no se acaba la partida: se queda de fantasma."
        icon={<Icon name="people" className="h-7 w-7" />}
      >
        <div className="flex flex-wrap gap-2">
          <Tag tone="forest">1–8 jugadores</Tag>
          <Tag>Primera persona</Tag>
        </div>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="excursionista-title" className="panel-parchment relative overflow-hidden p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/img/char-excursionista.png")}
            alt="Excursionista con barba, chaleco y vaqueros"
            className="float-right -mt-2 ml-3 h-48 w-auto drop-shadow-[0_6px_4px_rgba(0,0,0,0.3)] sm:h-56"
          />
          <h2 id="excursionista-title" className="text-2xl text-bark-800">
            El excursionista
          </h2>
          <p className="mt-1 font-hand text-lg text-forest-700">Tú y tus amigos.</p>
          <ul className="mt-3 space-y-2 text-ink-soft">
            {hiker.map((line) => (
              <li key={line} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-tang-500" />
                {line}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="fantasma-title" className="panel-parchment p-6">
          <h2 id="fantasma-title" className="text-2xl text-bark-800">
            El fantasma
          </h2>
          <p className="mt-1 font-hand text-lg text-forest-700">Morir tiene su gracia.</p>
          <ul className="mt-3 space-y-2 text-ink-soft">
            {ghost.map((line) => (
              <li key={line} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-river-500" />
                {line}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-10" aria-labelledby="mas-title">
        <SectionHeading title="Sigue leyendo" id="mas-title" icon={<Icon name="pin" className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-2">
          <RelatedLink href="/guia" label="Guía de supervivencia" meta="Fogatas, resurrección y mecánicas" icon={<Icon name="book" className="h-5 w-5" />} />
          <RelatedLink href="/enemigos" label="Enemigos" meta="Lo que te persigue" icon={<Icon name="monster" className="h-5 w-5" />} />
        </div>
      </section>
      
    </PageShell>
  );
}
