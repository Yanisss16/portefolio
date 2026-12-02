import {
  ArrowUpRight,
  CalendarClock,
  Calculator,
  ChartLine,
  Check,
  FileSpreadsheet,
  Printer,
  ScanSearch,
  ShoppingBag,
  Timer,
  TrendingUp,
} from "lucide-react";
import DemoVideo from "./DemoVideo";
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

/* ---------- Visuel projet 3 : aperçu du tableau de bord ventes ---------- */
const months = ["Juil", "Août", "Sept", "Oct", "Nov", "Déc", "Jan", "Fév", "Mars"];
const history = [42, 45, 41, 48, 51, 54]; // CA mensuel en k€
const forecast = [56.5, 58.5, 61]; // projection sur 3 mois
const spread = [2.5, 4.5, 6.5]; // demi-largeur de l'intervalle de confiance

function ForecastPreview() {
  const W = 300;
  const H = 110;
  const x = (i: number) => 12 + (i * (W - 24)) / (months.length - 1);
  const y = (v: number) => H - 8 - ((v - 30) / 40) * (H - 16);
  const pts = (vals: number[], offset = 0) =>
    vals.map((v, i) => `${x(i + offset)},${y(v)}`).join(" ");

  const last = history.length - 1;
  const forecastLine = pts([history[last], ...forecast], last);
  const bandUpper = [history[last], ...forecast.map((v, i) => v + spread[i])];
  const bandLower = [history[last], ...forecast.map((v, i) => v - spread[i])];
  const band = [
    ...bandUpper.map((v, i) => `${x(i + last)},${y(v)}`),
    ...bandLower.map((v, i) => `${x(i + last)},${y(v)}`).reverse(),
  ].join(" ");

  const kpis = [
    { label: "Chiffre d'affaires", value: "281 k€" },
    { label: "Marge brute", value: "38,4 %" },
    { label: "Panier moyen", value: "47,20 €" },
  ];

  return (
    <div className="rounded-xl border border-line bg-surface p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-ink">ventes_2025.xlsx</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
          <Check size={12} /> 142 anomalies corrigées
        </span>
      </div>

      <dl className="mt-3 grid grid-cols-3 gap-2">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-lg border border-line bg-background px-2 py-2">
            <dt className="truncate text-[10px] text-muted">{k.label}</dt>
            <dd className="mt-0.5 font-mono text-xs font-semibold text-ink sm:text-sm">
              {k.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 rounded-lg border border-line p-2">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full text-accent"
          role="img"
          aria-label="Chiffre d'affaires mensuel et projection sur trois mois avec intervalle de confiance"
        >
          {[40, 50, 60].map((v) => (
            <line key={v} x1={0} x2={W} y1={y(v)} y2={y(v)} className="stroke-slate-200" strokeWidth={1} />
          ))}
          <polygon points={band} className="fill-blue-100" />
          <polyline
            points={pts(history)}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <polyline
            points={forecastLine}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          {history.map((v, i) => (
            <circle key={i} cx={x(i)} cy={y(v)} r={2.5} fill="currentColor" />
          ))}
        </svg>
        <div className="mt-1 flex justify-between px-1 text-[9px] text-slate-400">
          {months.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>

      <p className="mt-2 text-[10px] text-slate-400">
        Trait plein : réel · Pointillés : prévision · Zone bleue : intervalle de confiance
      </p>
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
          intro="Trois projets qui illustrent ma manière de travailler : partir d'un problème réel, livrer un outil simple qui fait gagner du temps."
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

              <div className="mt-auto pt-8">
                <a
                  href="https://optimisateur-planning-jpfk6llkj5wmd42lmmyupn.streamlit.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover sm:w-auto"
                >
                  Tester la démonstration
                  <ArrowUpRight size={16} />
                  <span className="sr-only">(s&apos;ouvre dans un nouvel onglet)</span>
                </a>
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

          {/* Projet 3 */}
          <article className="grid gap-8 rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col">
              <DemoVideo
                src="/demo-dataclean.mp4"
                label="Démonstration de DataClean & Forecast : import d'un fichier de ventes, nettoyage automatique et prévisions"
              />
              <div className="mt-6 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <ChartLine size={20} />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Python · Data analytics &amp; prévisions
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                DataClean &amp; Forecast — Nettoyage automatique &amp; prévisions
                financières
              </h3>

              <dl className="mt-5 space-y-4 text-sm leading-relaxed sm:text-base">
                <div>
                  <dt className="font-semibold text-ink">Problème résolu</dt>
                  <dd className="mt-1 text-muted">
                    Élimine les heures passées par les PME à nettoyer manuellement
                    des exports de ventes bruts (CSV/Excel) remplis d&apos;erreurs de
                    saisie, de doublons et de formats incohérents avant de pouvoir
                    analyser leur rentabilité.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Fonctionnement</dt>
                  <dd className="mt-2">
                    <ol className="space-y-2 text-muted">
                      <li className="flex gap-2">
                        <ScanSearch size={18} className="mt-0.5 shrink-0 text-accent" />
                        Importation d&apos;un fichier brut (CSV ou Excel) et détection
                        automatique des anomalies (doublons, devises mal formatées,
                        dates incohérentes, valeurs aberrantes) avec export d&apos;un
                        fichier propre.
                      </li>
                      <li className="flex gap-2">
                        <Calculator size={18} className="mt-0.5 shrink-0 text-accent" />
                        Calcul instantané des indicateurs clés (chiffre d&apos;affaires,
                        marge brute, panier moyen) et génération de graphiques
                        interactifs.
                      </li>
                      <li className="flex gap-2">
                        <TrendingUp size={18} className="mt-0.5 shrink-0 text-accent" />
                        Projection mathématique du chiffre d&apos;affaires sur les 3
                        prochains mois par régression linéaire avec intervalle de
                        confiance.
                      </li>
                    </ol>
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <TechList items={["Python", "Pandas", "Scikit-Learn", "Plotly", "Streamlit"]} />
              </div>

              <div className="mt-auto pt-8">
                <a
                  href="https://analyseventes-kdbceddsgyekbf3cy8jzzc.streamlit.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover sm:w-auto"
                >
                  Tester la démonstration
                  <ArrowUpRight size={16} />
                  <span className="sr-only">(s&apos;ouvre dans un nouvel onglet)</span>
                </a>
              </div>
            </div>

            <div className="flex items-center rounded-xl bg-background p-4 sm:p-6">
              <div className="w-full">
                <ForecastPreview />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
