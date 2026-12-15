import type { Metadata } from "next";
import { PageShell, PageHeader, SectionHeading, Tag, RelatedLink } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Modos",
  description: "Cómo se juega HEADS UP!: cooperativo de 1 a 8 jugadores, condiciones de victoria y derrota.",
  alternates: { canonical: "/modos" },
};

const modes = [
  {
    title: "Cooperativo",
    tag: "2–4 jugadores",
    text: "El modo principal: un friend slop cooperativo en el que el grupo cruza el bosque junto. Funciona de 1 a 8 jugadores y es más divertido entre 2 y 4. Con 8 jugadores, caos total.",
  },
  {
    title: "Solitario",
    tag: "1 jugador",
    text: "También se puede jugar solo. Los peligros, las caídas y los monstruos se ajustan al número de jugadores.",
  },
];

const rules = [
  { label: "Duración", value: "15–30 minutos" },
  { label: "Victoria", value: "Al menos un jugador llega a la gasolinera" },
  { label: "Derrota", value: "Todos los jugadores mueren a la vez" },
  { label: "Límite de tiempo", value: "No existe" },
  { label: "Mundo", value: "Generado por semilla en cada partida" },
];

export default function ModesPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Cómo se juega"
        title="Modos"
        subtitle="Partidas cortas y distintas cada vez: el recorrido es procedural y el ciclo de día y noche va rápido."
        icon={<Icon name="gamepad" className="h-7 w-7" />}
      >
        <div className="flex flex-wrap gap-2">
          <Tag tone="forest">Cooperativo</Tag>
          <Tag>1–8 jugadores</Tag>
        </div>
      </PageHeader>

      <section aria-labelledby="modos-title">
        <SectionHeading title="Modos de juego" id="modos-title" icon={<Icon name="gamepad" className="h-5 w-5" />} />
        <div className="grid gap-5 md:grid-cols-2">
          {modes.map((mode) => (
            <article key={mode.title} className="panel-parchment p-6">
              <Tag tone="day">{mode.tag}</Tag>
              <h3 className="mt-2 text-2xl text-bark-800">{mode.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{mode.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="reglas-title" className="mt-10">
        <SectionHeading title="Reglas de la partida" id="reglas-title" icon={<Icon name="flag" className="h-5 w-5" />} />
        <div className="panel-parchment p-6">
          <dl className="space-y-2">
            {rules.map((row) => (
              <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-bark-600/25 pb-2 last:border-0">
                <dt className="font-semibold text-ink-soft">{row.label}</dt>
                <dd className="font-display font-extrabold text-bark-800">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <RelatedLink href="/guia" label="Guía de supervivencia" meta="Ciclo día y noche, fogatas" icon={<Icon name="book" className="h-5 w-5" />} />
        <RelatedLink href="/mundo" label="Mundo" meta="Los tramos del recorrido" icon={<Icon name="leaf" className="h-5 w-5" />} />
      </div>
    </PageShell>
  );
}
