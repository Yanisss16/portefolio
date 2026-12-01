import { ArrowRight, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Grille discrète en arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)] opacity-60"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted shadow-sm sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Disponible pour missions freelance
          </span>

          <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl sm:leading-[1.1]">
            J&apos;aide les entreprises à{" "}
            <span className="text-accent">gagner du temps</span> : sites web
            sur mesure, outils de gestion et automatisation de calculs complexes.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Alliant rigueur mathématique (Licence de Mathématiques) et
            développement moderne (Python, Next.js, Excel), je conçois des outils
            simples, rapides et fiables pour automatiser vos tâches répétitives
            et développer votre visibilité en ligne.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projets"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover"
            >
              Voir mes réalisations
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              Discuter d&apos;un projet
            </a>
          </div>

          <p className="mt-8 flex items-start gap-2 text-sm text-muted">
            <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
            <span>
              Basé près d&apos;Orléans &amp; Chartres (France) — Disponible en
              télétravail partout en France.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
