import { Handshake, PackageCheck, Sigma } from "lucide-react";
import SectionHeading from "./SectionHeading";

const reasons = [
  {
    icon: Sigma,
    title: "Double compétence Maths & Code",
    text: "Une formation universitaire en mathématiques appliquée à la résolution de problèmes concrets d'entreprise.",
  },
  {
    icon: PackageCheck,
    title: "Solutions clé en main et sans jargon",
    text: "Vous recevez un outil simple à utiliser au quotidien (interface web ou fichier Excel), pas du code brut.",
  },
  {
    icon: Handshake,
    title: "Réactivité et tarifs adaptés aux TPE/PME",
    text: "Un interlocuteur unique, des délais courts et des devis transparents.",
  },
];

export default function WhyMe() {
  return (
    <section id="a-propos" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="À propos"
              title="Pourquoi travailler avec moi ?"
            />
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Je m&apos;appelle Yanis Rkhaili. Titulaire d&apos;une Licence de
              Mathématiques, je mets la logique et la rigueur du raisonnement
              mathématique au service des petites entreprises : moins de tâches
              répétitives, moins d&apos;erreurs, plus de temps pour votre cœur de
              métier.
            </p>
          </div>

          <ul className="space-y-4">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="flex gap-4 rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="text-base font-bold text-ink sm:text-lg">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted sm:text-base">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
