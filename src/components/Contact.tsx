"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, MapPin, Send } from "lucide-react";
import GithubIcon from "./GithubIcon";
import SectionHeading from "./SectionHeading";

const EMAIL = "rkhailiyanis@gmail.com";

const needs = [
  "Création de site web / landing page",
  "Automatisation Excel / logiciel sur mesure",
  "Optimisation de plannings / ressources",
  "Autre demande",
];

const inputClass =
  "mt-1.5 block w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-base text-ink shadow-sm placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 sm:text-sm";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [prepared, setPrepared] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Repli pour les navigateurs sans accès au presse-papiers
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const need = String(data.get("need") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `[Portfolio] ${need} — ${name}`;
    const body = `Bonjour Yanis,\n\n${message}\n\n—\n${name}\n${email}\nBesoin : ${need}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }

  return (
    <section id="contact" className="scroll-mt-20 border-t border-line bg-surface py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Parlons de votre projet"
            intro="Décrivez-moi votre besoin en quelques lignes : je vous réponds sous 24 h ouvrées avec une première estimation, sans engagement."
          />

          <div className="mt-8 rounded-2xl border border-line bg-background p-5">
            <p className="text-sm font-medium text-muted">Écrivez-moi directement</p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 break-all font-semibold text-ink hover:text-accent"
              >
                <Mail size={18} className="shrink-0 text-accent" />
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors ${
                  copied
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-line bg-surface text-ink hover:bg-slate-50"
                }`}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Adresse copiée !" : "Copier l'adresse"}
              </button>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? "Adresse e-mail copiée dans le presse-papiers" : ""}
            </span>
          </div>

          <ul className="mt-6 space-y-3 text-sm text-muted">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
              Près d&apos;Orléans &amp; Chartres — télétravail partout en France
            </li>
            <li>
              <a
                href="https://github.com/Yanisss16"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-ink hover:text-accent"
              >
                <GithubIcon size={16} />
                github.com/Yanisss16
              </a>
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-line bg-background p-5 shadow-sm sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-ink">
                Nom
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Marie Dupont"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-ink">
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="marie@entreprise.fr"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="need" className="text-sm font-medium text-ink">
                Type de besoin
              </label>
              <select id="need" name="need" required defaultValue="" className={inputClass}>
                <option value="" disabled>
                  Sélectionnez une option
                </option>
                {needs.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="text-sm font-medium text-ink">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Ex. : je gère une équipe de 12 personnes et je passe mes lundis à faire les plannings sur Excel…"
                className={`${inputClass} resize-y`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover"
          >
            <Send size={16} />
            Préparer l&apos;e-mail
          </button>

          <p className="mt-3 text-center text-xs text-muted" aria-live="polite">
            {prepared ? (
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                <Check size={14} /> Votre messagerie s&apos;est ouverte avec le
                message prérempli. Rien ne s&apos;est passé ? Copiez l&apos;adresse
                ci-contre.
              </span>
            ) : (
              "Votre logiciel de messagerie s'ouvrira avec votre message prérempli."
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
