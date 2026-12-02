import { Check, FileSpreadsheet, Globe, Route } from "lucide-react";
import SectionHeading from "./SectionHeading";

const services = [
  {
    icon: Globe,
    title: "Création de sites web & landing pages",
    text: "Sites vitrines modernes, rapides, adaptés aux mobiles et optimisés pour convertir vos visiteurs en clients.",
    points: ["Artisans, commerces, indépendants", "Référencement local soigné", "Mise en ligne clé en main"],
    price: "200 €",
  },
  {
    icon: FileSpreadsheet,
    title: "Automatisation Excel & petits logiciels sur mesure",
    text: "Transformation de vos fichiers Excel complexes en outils automatisés qui travaillent à votre place.",
    points: ["Scripts Python & macros", "Tableaux de bord", "Simulateurs de devis"],
    price: "250 €",
  },
  {
    icon: Route,
    title: "Optimisation de plannings & gestion des ressources",
    text: "Algorithmes sur mesure pour répartir automatiquement les horaires de vos équipes ou optimiser vos tournées et stocks sous contraintes.",
    points: ["Plannings conformes au droit du travail", "Tournées de livraison", "Gestion de stocks"],
    price: "400 €",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-y border-line bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Mes services"
          title="Ce que je peux faire pour votre entreprise"
          intro="Trois façons concrètes de vous faire gagner du temps, de l'argent et de la visibilité."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, title, text, points, price }, i) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl border border-line bg-background p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-white">
                  <Icon size={22} />
                </span>
                <span className="font-mono text-sm text-slate-400">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold leading-snug tracking-tight text-ink">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{text}</p>
              <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-ink">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Check size={16} className="shrink-0 text-accent" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <p className="flex items-baseline justify-between gap-2 rounded-lg bg-accent-soft px-4 py-3">
                  <span className="text-sm font-medium text-muted">À partir de</span>
                  <span className="text-xl font-bold tracking-tight text-accent">{price}</span>
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          Tarifs indicatifs — Devis fixe et gratuit établi sous 24 h selon vos besoins.
        </p>
      </div>
    </section>
  );
}
