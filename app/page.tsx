import type { Metadata } from "next";
import Link from "next/link";
import { HeroSearch } from "@/components/site/HeroSearch";
import { PageShell, SectionHeading, Tag, RelatedLink } from "@/components/ui/Primitives";
import { EnemyCard, ItemCard, UpdateList } from "@/components/cards/Cards";
import { asset } from "@/lib/asset";
import { Icon } from "@/components/ui/Icon";
import { enemies } from "@/lib/content/enemies";
import { getItem } from "@/lib/content/items";
import { updates } from "@/lib/content/guide";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "HEADS UP! WIKI — La guía de supervivencia del bosque",
  description: site.description,
  alternates: { canonical: "/" },
};

const categories = [
  { img: "tile-personajes.jpg", title: "Personajes", href: "/personajes" },
  { img: "tile-enemigos.jpg", title: "Enemigos", href: "/enemigos" },
  { img: "tile-objetos.jpg", title: "Objetos", href: "/objetos" },
  { img: "tile-mundo.jpg", title: "Mundo", href: "/mundo" },
  { img: "tile-modos.jpg", title: "Modos", href: "/modos" },
];

export default function HomePage() {
  const orejas = enemies.find((enemy) => enemy.slug === "el-orejas")!;
  const silbato = getItem("silbato")!;
  const cuerda = getItem("cuerda")!;

  return (
    <PageShell className="pb-4">
      <section aria-labelledby="hero-title" className="relative mt-16 sm:mt-20 lg:mt-24">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 lg:flex-row lg:justify-center lg:gap-0">
          <div className="panel-parchment relative z-10 w-full max-w-xl px-6 pb-7 pt-8 text-center sm:px-9 lg:-mr-6">
            <h1 id="hero-title" className="text-balance text-[2rem] leading-[1.02] text-bark-800 sm:text-[2.6rem]">
              Bienvenido a la Wiki de HEADS UP!
            </h1>
            <p className="mx-auto mt-3 max-w-md text-pretty leading-relaxed text-ink-soft">
              La guía oficial del juego. Aquí encontrarás toda la información sobre el mundo, los personajes,
              objetos, enemigos, modos y mucho más.
            </p>
            <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
              <Link href="/historia" className="btn btn-secondary">
                <Icon name="flag" className="h-4 w-4" />
                ¿Qué es HEADS UP!?
              </Link>
              <Link href="/guia" className="btn btn-secondary">
                <Icon name="book" className="h-4 w-4" />
                Guía de inicio
              </Link>
            </div>
            <HeroSearch />
          </div>

          <figure className="relative w-64 shrink-0 rotate-[5deg] rounded-sm border-[10px] border-b-[26px] border-parch-50 bg-parch-50 shadow-[0_14px_28px_rgba(0,0,0,0.4)] sm:w-80 lg:-mt-10">
            <span
              aria-hidden="true"
              className="absolute -top-4 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-berry-500 bg-berry-400 shadow-[0_3px_3px_rgba(0,0,0,0.4)]"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/img/hero-photo.jpg")} alt="El camino del campamento entre los árboles" className="block aspect-[4/3] w-full object-cover" />
          </figure>
        </div>
      </section>

      <section aria-labelledby="categorias-title" className="mt-12">
        <h2 id="categorias-title" className="sr-only">
          ¿Qué necesitas consultar?
        </h2>
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <Link key={category.href} href={category.href} className="group block">
              <article className="panel-wood overflow-hidden p-1.5 transition duration-200 group-hover:-translate-y-1.5 group-hover:shadow-[0_14px_24px_rgba(0,0,0,0.4)]">
                <div className="overflow-hidden rounded-lg border-2 border-bark-900/70">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(`/img/${category.img}`)}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.07]"
                  />
                </div>
                <h3 className="py-2 text-center font-display text-xl font-extrabold leading-tight text-carved-sm">
                  {category.title}
                </h3>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="updates-title" className="mt-11">
        <SectionHeading
          title="Últimas actualizaciones"
          eyebrow="Tablón de novedades"
          icon={<Icon name="megaphone" className="h-5 w-5" />}
          action={
            <Link
              href="/actualizaciones"
              className="flex items-center gap-1.5 font-display text-sm font-bold text-sun-300 underline decoration-sun-500/50 decoration-2 underline-offset-4 hover:text-sun-400"
            >
              Ver el tablón completo <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          }
        />

        <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
          <div className="panel-wood p-2.5">
            <div className="panel-parchment-flat px-3.5 py-3.5 sm:px-4">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Tag tone="demo">Demostración</Tag>
                <p className="text-xs font-semibold text-ink-soft">
                  Panel preparado para las notas oficiales de la wiki y del juego.
                </p>
              </div>
              <UpdateList entries={updates} />
              <p className="mt-3 border-t border-bark-700/20 pt-2.5 text-xs leading-relaxed text-bark-600">
                Todavía no hay versiones ni actualizaciones reales publicadas. Estas entradas son contenido de
                demostración y se sustituirán por las notas oficiales.
              </p>
            </div>
          </div>

          <aside aria-labelledby="chuleta-title" className="panel-parchment relative self-start p-5">
            <span className="absolute right-4 top-4 rotate-12 font-hand text-2xl text-berry-500/70" aria-hidden="true">
              ¡ojo!
            </span>
            <h3 id="chuleta-title" className="text-xl text-bark-800">
              Chuleta del excursionista
            </h3>
            <p className="mt-1 font-hand text-lg text-forest-700">Pégala en la mochila antes de salir.</p>
            <dl className="mt-3 space-y-1.5">
              {[
                { label: "El día dura", value: "7 minutos" },
                { label: "La noche dura", value: "7 minutos" },
                { label: "Huecos de inventario", value: "2" },
                { label: "Derribo con un golpe", value: "8+ de daño" },
                { label: "Ritual de la fogata", value: "5 segundos" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-2 border-b border-dashed border-bark-600/25 pb-1.5 last:border-0"
                >
                  <dt className="text-sm font-semibold text-ink-soft">{row.label}</dt>
                  <dd className="font-display text-sm font-extrabold text-bark-800">{row.value}</dd>
                </div>
              ))}
            </dl>
            <Link href="/guia" className="btn btn-sm btn-secondary mt-4 w-full">
              Abrir la guía
            </Link>
          </aside>
        </div>
      </section>

      <section aria-labelledby="fichas-title" className="mt-11">
        <SectionHeading
          title="Fichas para empezar"
          eyebrow="Del tablón"
          icon={<Icon name="pin" className="h-5 w-5" />}
          action={
            <Link
              href="/enemigos"
              className="flex items-center gap-1.5 font-display text-sm font-bold text-sun-300 underline decoration-sun-500/50 decoration-2 underline-offset-4 hover:text-sun-400"
            >
              Todos los enemigos <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <EnemyCard enemy={orejas} />
          <ItemCard item={silbato} />
          <ItemCard item={cuerda} />
        </div>
      </section>

      <section aria-labelledby="empieza-title" className="mt-11">
        <div className="panel-wood p-3">
          <div className="relative overflow-hidden rounded-xl border-2 border-bark-900/50 bg-forest-800 px-5 py-6 sm:px-7">
            <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-lime-500/10 blur-2xl" />
            <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-lime-300">
                  Primer día en el bosque
                </p>
                <h2 id="empieza-title" className="mt-1 text-2xl text-carved-sm">
                  Empieza por el ciclo de día y noche
                </h2>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-parch-100/85">
                  Siete minutos de luz, siete minutos de oscuridad y un inventario de dos huecos. Entender el
                  reloj del bosque es la diferencia entre llegar a la gasolinera o quedarte a vivir en él.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                <Link href="/guia#ciclo-dia-y-noche" className="btn btn-primary btn-sm">
                  Ver el ciclo
                </Link>
                <Link href="/historia" className="btn btn-secondary btn-sm">
                  La historia
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <RelatedLink
          href="/objetos#sistema-de-impactos"
          label="Sistema de impactos y derribos"
          meta="La regla de los 8 puntos"
          icon={<Icon name="target" className="h-5 w-5" />}
        />
        <RelatedLink
          href="/mundo"
          label="Los siete tramos del recorrido"
          meta="Del campamento a la gasolinera"
          icon={<Icon name="pin" className="h-5 w-5" />}
        />
      </div>
    </PageShell>
  );
}
