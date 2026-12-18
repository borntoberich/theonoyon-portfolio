# theonoyon-portfolio

Portfolio de Théo Noyon - Junior GTM & Marketing Operations.

**En ligne :** [theonoyon-portfolio.vercel.app](https://theonoyon-portfolio.vercel.app)

## En bref

- **5 case studies** de projets réels (IA appliquée au marketing, automatisation, études), une page presse et une page About.
- **DA éditoriale chaude** : ivoire, encre et kraft, titres en Fraunces, texte en Geist, thème clair par défaut et thème sombre.
- **Hero génératif en WebGL** : shader écrit à la main (aucune librairie 3D), qui réagit au défilement et à la souris. À ~60 images/s, la résolution baisse d'elle-même si le GPU peine, l'animation s'arrête hors écran et se met en pause sur demande. Le hero revient à un dégradé CSS sans WebGL ou si le contexte GPU est perdu.
- **Animations en CSS** : apparitions au scroll, titres révélés mot par mot, manifeste qui s'allume au fil de la lecture (scroll-driven animations). Toutes respectent `prefers-reduced-motion`.
- **Accessibilité** : lien d'évitement, focus visible partout, contrastes AA, navigation clavier, textes alternatifs pour les lecteurs d'écran.
- **Mesure d'audience** sans cookie (Vercel Web Analytics), téléchargements du CV compris.
- **Qualité mesurée** (Lighthouse, site en ligne, décembre 2026) : performance 95 à 97 sur mobile et 100 sur ordinateur, 100 en accessibilité, bonnes pratiques et SEO.

## Stack

Next.js 15 (App Router, pages statiques, TypeScript strict) · Tailwind CSS 4 · WebGL 1 · next-themes · next/font (Fraunces, Geist, Geist Mono) · Vercel Web Analytics · hébergement Vercel.

## Développement

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production
npm run start      # sert le build
npm run lint
```

Node 20+ requis.

## Structure

```
app/                       routes (App Router), sitemap, robots, images Open Graph, page 404
  projects/<slug>/         les 5 case studies
  press/figaro/            page presse
  about/                   parcours
components/portfolio/      composants du site (Nav, Hero, ShaderCanvas, ProjectCard, Reveal…)
components/ui/             bouton (base shadcn/ui)
content/projects.ts        contenu typé des projets (cartes + case studies)
content/press.ts           contenu de la page presse
lib/shader.ts              shader WebGL du hero et du panneau Contact
lib/palette.ts             palette pour les images Open Graph (source : app/globals.css)
lib/og.tsx                 images de partage (accueil : style du hero, converti en JPEG)
assets/og-hero-texture.jpg fond de l'image de partage : image fixe du shader du hero
lib/site.ts                URL du site, email, LinkedIn, CV
public/                    CV, rapport PDF, visuel presse
```

- **Modifier un projet** : `content/projects.ts`.
- **Palette** : variables CSS dans `app/globals.css` (`:root` pour le thème clair, `.dark` pour le sombre, couleurs fixes du hero dans `:root`).
- **Remplacer un PDF** : déposer le nouveau fichier sous le même nom dans `public/`.

## Déploiement

Chaque push sur `main` est déployé automatiquement par Vercel. En-têtes de sécurité (CSP, anti-iframe, etc.) définis dans `next.config.ts`.

Variable optionnelle : `NEXT_PUBLIC_SITE_URL` (ex. un nom de domaine personnalisé) pour les URLs canoniques, Open Graph et le sitemap. Sans elle, l'URL de production Vercel est utilisée.

## Auteur

Théo Noyon - [theonoyon-portfolio.vercel.app](https://theonoyon-portfolio.vercel.app) · [linkedin.com/in/theo-noyon](https://www.linkedin.com/in/theo-noyon)
