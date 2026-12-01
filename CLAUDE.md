@AGENTS.md

# Portfolio — Yanis Rkhaili

Site vitrine one-page pour décrocher des missions freelance (PME, commerçants, artisans).

## Stack
- Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · `lucide-react`
- Sections dans `src/components/`, assemblées dans `src/app/page.tsx`
- Couleurs définies comme tokens dans `src/app/globals.css` (`@theme`)
- Vérifier avec `npm run build` (zéro erreur TS) avant de livrer

## Règles de design
- Épuré, pro, orienté ingénierie/business : pas de néon, pas d'effets surchargés
- Fond `#F8FAFC` (`bg-background`), cartes `#FFFFFF` (`bg-surface`) bordure `#E2E8F0` (`border-line`)
- Texte principal `#0F172A` (`text-ink`), accent `#2563EB` (`bg-accent`) pour boutons et badges
- Mobile-first : tester à 360 px, pas de scroll horizontal
- Textes 100 % en français professionnel, jamais de Lorem ipsum
- Icônes : `lucide-react` (pas d'icônes de marque dans lucide v1 → `GithubIcon.tsx`)
