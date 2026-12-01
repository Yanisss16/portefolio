import {
  ArrowUpRight,
  CalendarClock,
  Check,
  FileSpreadsheet,
  Info,
  Printer,
  ShoppingBag,
  Timer,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies utilisées">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-md border border-line bg-background px-2.5 py-1 font-mono text-xs font-medium text-ink"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

/* ---------- Visuel projet 1 : aperçu d'un planning généré ---------- */
const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
type Shift = "M" | "S" | "R" | "C";
const team: { name: string; shifts: Shift[] }[] = [
  { name: "Claire", shifts: ["M", "M", "S", "R", "M", "S"] },
  { name: "Karim", shifts: ["S", "R", "M", "M", "S", "R"] },
  { name: "Julie", shifts: ["C", "C", "C", "M", "M", "M"] },
  { name: "Thomas", shifts: ["R", "S", "S", "S", "R", "M"] },
];
const shiftStyle: Record<Shift, string> = {
  M: "bg-blue-100 text-blue-800",
  S: "bg-indigo-100 text-indigo-800",
  R: "bg-slate-100 text-slate-500",
  C: "bg-amber-100 text-amber-800",
};

function PlanningPreview() {
  return (
    <div className="rounded-xl border border-line bg-surface p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-ink">Semaine 12 — Équipe magasin</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
          <Timer size={12} /> Résolu en 0,4 s
        </span>
      </div>
      <div className="mt-3 overflow-hidden rounded-lg border border-line">
        <table className="w-full table-fixed text-center text-[11px]">
          <thead className="bg-background text-muted">
            <tr>
              <th className="w-16 py-1.5 text-left pl-2 font-medium">Équipe</th>
              {days.map((d) => (
                <th key={d} className="py-1.5 font-medium">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {team.map((p) => (
              <tr key={p.name} className="border-t border-line">
                <td className="truncate py-1.5 pl-2 text-left font-medium text-ink">
                  {p.name}
                </td>
                {p.shifts.map((s, i) => (
                  <td key={i} className="p-1">
                    <span
                      className={`block rounded py-1 font-semibold ${shiftStyle[s]}`}
                    >
                      {s}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-3 grid grid-cols-1 gap-1.5 text-[11px] text-muted sm:grid-cols-3">
        {["Repos de 11 h respecté", "Plafond 35 h / semaine", "Congés intégrés"].map(
          (c) => (
            <li key={c} className="flex items-center gap-1">
              <Check size={12} className="shrink-0 text-emerald-600" />
              {c}
            </li>
          ),
        )}
      </ul>
      <p className="mt-2 text-[10px] text-slate-400">
        M : matin · S : soir · R : repos · C : congé
      </p>
    </div>
  );
}

/* ---------- Visuel projet 2 : aperçu du Click & Collect ---------- */
const menu = [
  { name: "Margherita", price: 10.5, qty: 2 },
  { name: "Diavola", price: 13, qty: 1 },
  { name: "Tiramisu maison", price: 6, qty: 1 },
];

function ClickCollectPreview() {
  const total = menu.reduce((s, m) => s + m.price * m.qty, 0);
  const fmt = (n: number) =>
    n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
  return (
    <div className="mx-auto w-full max-w-xs rounded-[1.75rem] border border-line bg-ink p-2 shadow-sm">
      <div className="rounded-[1.4rem] bg-surface p-4">
        <p className="text-xs font-semibold text-ink">L&apos;Atelier Napolitain</p>
        <div className="mt-3 flex gap-1.5 text-[11px] font-medium">
          <span className="rounded-full bg-ink px-2.5 py-1 text-white">Pizzas</span>
          <span className="rounded-full border border-line px-2.5 py-1 text-muted">
            Végétariennes
          </span>
          <span className="rounded-full border border-line px-2.5 py-1 text-muted">
            Desserts
          </span>
        </div>
        <ul className="mt-3 divide-y divide-line text-xs">
          {menu.map((m) => (
            <li key={m.name} className="flex items-center justify-between py-2">
              <span className="text-ink">
                <span className="mr-1.5 font-semibold text-accent">{m.qty}×</span>
                {m.name}
              </span>
              <span className="font-mono text-muted">{fmt(m.price * m.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-center justify-between border-t border-line pt-3 text-xs">
          <span className="font-semibold text-ink">Total</span>
          <span className="font-mono font-semibold text-ink">{fmt(total)}</span>
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-accent py-2 text-xs font-semibold text-white">
          <ShoppingBag size={14} /> Retrait à 19 h 30
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projets" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Mes réalisations"
          title="Des outils concrets, pensés pour le terrain"
          intro="Deux projets qui illustrent ma manière de travailler : partir d'un problème réel, livrer un outil simple qui fait gagner du temps."
        />

        <div className="mt-12 space-y-8">
          {/* Projet 1 */}
          <article className="grid gap-8 rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <CalendarClock size={20} />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Python · Recherche opérationnelle
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                Générateur automatique de plannings d&apos;équipe
              </h3>

              <dl className="mt-5 space-y-4 text-sm leading-relaxed sm:text-base">
                <div>
                  <dt className="font-semibold text-ink">Problème résolu</dt>
                  <dd className="mt-1 text-muted">
                    Élimine les 3 à 4 heures passées chaque semaine par les
                    managers à construire les horaires sur Excel, en évitant toute
                    erreur de droit du travail (repos obligatoire de 11 h,
                    plafonds d&apos;heures hebdomadaires, congés).
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Fonctionnement</dt>
                  <dd className="mt-2">
                    <ol className="space-y-2 text-muted">
                      <li className="flex gap-2">
                        <FileSpreadsheet size={18} className="mt-0.5 shrink-0 text-accent" />
                        Import d&apos;un simple fichier Excel (équipe, contrats, congés).
                      </li>
                      <li className="flex gap-2">
                        <Timer size={18} className="mt-0.5 shrink-0 text-accent" />
                        Résolution mathématique en moins d&apos;une seconde via un
                        solveur de contraintes (Google OR-Tools).
                      </li>
                      <li className="flex gap-2">
                        <Printer size={18} className="mt-0.5 shrink-0 text-accent" />
                        Export d&apos;un planning coloré, prêt à imprimer.
                      </li>
                    </ol>
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <TechList items={["Python", "Google OR-Tools", "Streamlit", "Pandas / Excel"]} />
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row sm:items-center">
                <a
                  href="#contact"
                  title="Démo interactive disponible sur demande"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Voir la démonstration
                  <ArrowUpRight size={16} />
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                  <Info size={14} className="text-accent" />
                  Démo interactive disponible sur demande
                </span>
              </div>
            </div>

            <div className="flex items-center rounded-xl bg-background p-4 sm:p-6">
              <div className="w-full">
                <PlanningPreview />
              </div>
            </div>
          </article>

          {/* Projet 2 */}
          <article className="grid gap-8 rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-12">
            <div className="order-2 flex items-center justify-center rounded-xl bg-background p-6 lg:order-1">
              <ClickCollectPreview />
            </div>

            <div className="order-1 flex flex-col lg:order-2">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <ShoppingBag size={20} />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Web · Commerce local
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                L&apos;Atelier Napolitain — Site vitrine &amp; Click &amp; Collect
              </h3>

              <dl className="mt-5 space-y-4 text-sm leading-relaxed sm:text-base">
                <div>
                  <dt className="font-semibold text-ink">Problème résolu</dt>
                  <dd className="mt-1 text-muted">
                    Création d&apos;une présence en ligne rapide et mobile-first
                    pour une pizzeria artisanale, intégrant une carte filtrable et
                    un simulateur de commande Click &amp; Collect avec calcul
                    automatique du panier.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Ce que ça change</dt>
                  <dd className="mt-2">
                    <ul className="space-y-2 text-muted">
                      {[
                        "Une carte consultable en deux secondes depuis un téléphone.",
                        "Des commandes préparées à l'avance, sans erreur de total.",
                        "Un site léger, hébergé et mis en ligne en quelques jours.",
                      ].map((b) => (
                        <li key={b} className="flex gap-2">
                          <Check size={18} className="mt-0.5 shrink-0 text-accent" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <TechList items={["Next.js", "Tailwind CSS", "TypeScript", "Vercel"]} />
              </div>

              <div className="mt-auto pt-8">
                <a
                  href="https://pizzayns.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover sm:w-auto"
                >
                  Visiter le site en direct
                  <ArrowUpRight size={16} />
                  <span className="sr-only">(s&apos;ouvre dans un nouvel onglet)</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
