# Cyril Krylatov, développeur front-end senior

Référent HTML/CSS/JS, a11y, Web Vitals. 15 ans d’expérience, dont 12 à piloter le front d’une marketplace e-commerce : design system, performance, accessibilité.

Version HTML : https://cyrilou.me/cv/

## Stack et méthodes

### Avec l’IA

- orchestration multi-agents
- tâches parallèles grâce aux worktrees
- utilisation de plusieurs MCP (documentation indexée, Chrome DevTools, Sentry…)
- optimisation des tokens
- création de Skills personnalisés pour éviter les tâches répétitives
- maîtrise du code produit par les agents

### Qualité et process

- recettage systématique avant mise en production
- code review du JS écrit par les développeurs back
- intégration pixel perfect vis-à-vis du fichier Figma
- amélioration constante de l’accessibilité
- amélioration des Web Core Vitals

### Langages et frameworks

- HTML sémantique
- CSS moderne : approche design tokens, defensive CSS, custom properties, container queries…
- Vanilla JavaScript, Stimulus
- Symfony UX
- Bootstrap 5

## Expérience professionnelle

### [ComeUp](https://comeup.com/) (ex [5euros.com](https://5euros.com/)) — janvier 2017 – maintenant

#### Référent front-end

- pilotage du codebase front sur la durée,
- refactoring par cycles et changements structurels sans interrompre le delivery,
- seul intervenant sur le HTML et le CSS, mise en place de d’architecture JavaScript,
- code review du JS écrit par les développeurs back avant merge,
- mise en place de nombreux composants et nouvelles pages,
- [retour d’expérience détaillé sur mon blog](https://cyrilou.me/blog/2024-10-01-10-ans-a-soccuper-du-front-du-meme-site-comment-ca-va/).

#### Design System interne — conception, implémentation, documentation

- design system bâti sur Bootstrap 5 : thème Sass unifié (couleurs, typographie, spacing, breakpoints) ;
- tokens exposés en [custom properties CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties) pour la variation runtime,
- conventions de nommage, composants standardisés à partir des primitives Bootstrap ;
- rédaction et maintenance de la documentation interne, référence pour toute l’équipe.

#### Industrialisation du framework CSS

- Rationalisation de l’arbre d’imports Bootstrap
- mise en place de différents tooling front : d’abord Grunt, puis Webpack Encore, puis Symfony Reprise
- résultat : un CSS léger, sans redondance ni styles qui ne sert pas la page

#### Sortie progressive de jQuery vers Vanilla JS et Stimulus

- Problème : grâce à l’ES6, [jQuery devenait vraiment superflu](https://youmightnotneedjquery.com/)
- Refactoring continu du legacy JavaScript
- Réécriture en Vanilla JS puis re-structuration via des controllers Stimulus
- Résultat : moins de dépendances, code plus lisible, meilleur parsing, découplage HTML/JS

#### Trois refontes complètes de l’identité visuelle

- Migration du CSS et du HTML à chaque changement d’identité, sans gel du produit
- À chaque changement d’identité correspond ses propres composants et ses propres styles à mettre à jour sans friction

#### Performance et accessibilité mesurées au fil de l’eau

- Suivi des [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals?hl=fr) sur les pages critiques : repaints/reflows, CLS, INP, préchargement raisonné
- Accessibilité : HTML sémantique, navigation clavier, gestion du focus (modales, dropdowns), contrastes vérifiés
- Perf et a11y vérifiées au même titre à chaque évolution front

Mesures :

- PageSpeed Insights · mobile : 96 % en performances, 100 % en accessibilité, 100 % en bonnes pratiques, 100 % en SEO et 2/2 en navigation agentique.
- Google Search Console · Core Web Vitals mobile : près de 4 000 URL offrent une expérience satisfaisante, contre 594 qui présentent encore un problème.

#### Développement continu du produit

- Intégration régulière de nouvelles pages et de nouveaux composants
- Responsive par défaut
- [Defensive CSS](https://defensivecss.dev/) pour absorber les contenus utilisateurs imprévus

### [BetaSeries](https://betaseries.com) — septembre 2014 – janvier 2017

- mise à plat en CSS (méthodologie BEM) d’une très grosse codebase en Less,
- montées de versions de Bootstrap
- refacto de composants jQuery en Vanilla puis avec React (liste de films, agenda, épisodes à voir…),
- création de la version mobile,
- création d’un mode nuit avec notamment la mise en place des variables CSS,
- refacto du code legacy dans des templates Twig en modules réutilisables,
- TMA venue des utilisateurs.

### [Colorz](http://colorz.fr) — octobre 2011 – août 2014

- premiers pas dans BEM et SMACSS,
- jQuery, mootools et Vanilla ;
- intégration dans Magento et WordPress,
- création de starter-kit pour Magento,
- refacto de codes legacies.

### Quatre Vents — juin 2011 – octobre 2011

- intégration de newsletters B2B pour des clients exigeants,
- création de sites évènementiels (support IE6 / 7, j’ai connu) ;
- mises à jour HTML5 / jQuery du site du groupe,
- mise en place d’une coordination des pôles des graphistes et développeurs pour voir ce qui est techniquement possible ou non de faire,
- différentes bannières flash.

## Et sinon ?

J’aime bien [écrire sur mon blog](https://cyrilou.me/), la [photographie](http://instagram.com/IAmNotCyril) et Lénou, mon chat.

Niveau [équivalent C1](https://www.service-public.gouv.fr/particuliers/vosdroits/F34739) en anglais.

## Envie de me contacter ?

[cv@cyrilou.me](mailto:cv@cyrilou.me) — [blog](https://cyrilou.me/) — [GitHub](https://github.com/CyrilKrylatov)
