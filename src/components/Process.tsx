import { Code, FileCheck, MessagesSquare, Rocket } from "lucide-react";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    icon: MessagesSquare,
    title: "Échange gratuit (15 min)",
    text: "Analyse de votre besoin, de vos contraintes et de vos fichiers actuels, sans engagement.",
  },
  {
    icon: FileCheck,
    title: "Devis fixe & maquette",
    text: "Chiffrage clair et transparent avant de démarrer, avec validation de l'interface — aucune mauvaise surprise.",
  },
  {
    icon: Code,
    title: "Développement & tests",
    text: "Création de votre site ou outil sur mesure et vérification avec vos données réelles.",
  },
  {
    icon: Rocket,
    title: "Livraison & prise en main",
    text: "Mise en ligne clé en main accompagnée d'une courte vidéo de formation pour votre équipe.",
  },
];

export default function Process() {
  return (
    <section id="methode" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Méthodologie"
          title="Comment ça se passe ?"
          intro="Un accompagnement simple, transparent et sans jargon technique, de l'idée jusqu'à la prise en main."
        />

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="flex flex-col rounded-2xl border border-line bg-surface p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Icon size={22} />
                </span>
                <span className="font-mono text-2xl font-semibold text-slate-300">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold leading-snug tracking-tight text-ink">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
