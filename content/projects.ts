export type ListItem = string | { title: string; text: string }

export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: ListItem[] }
  | { type: "ol"; items: ListItem[] }
  /** Schéma codé dans le site. */
  | { type: "figure"; figure: "quality-control-workflow" }

/** Bouton outlined : lien interne, externe (nouvel onglet) ou téléchargement. */
export type Cta = {
  label: string
  href: string
  external?: boolean
  /** Nom du fichier téléchargé. */
  download?: string
}

export type Section = {
  heading: string
  blocks: Block[]
  /** Bouton affiché à la fin de la section. */
  cta?: Cta
}

export type Meta = { label: string; value: string }[]

export type Project = {
  slug:
    | "agent-ia"
    | "automation-ia"
    | "quality-control"
    | "family-office"
    | "esport-research"
  /** Card */
  tag: string
  title: string
  summary: string
  org: string
  date: string
  tags: string[]
  /** Case study */
  tldr: string
  meta: Meta
  /** Note sous les métadonnées. */
  note?: string
  sections: Section[]
  /** Bouton affiché à la fin du case study. */
  cta?: Cta
  seo: { title: string; description: string }
}

export const projects: Project[] = [
  {
    slug: "automation-ia",
    tag: "Process design",
    title:
      "Cartographie et architecture IA d'un processus Trade Marketing multi-pays",
    summary:
      "Analyse end-to-end d'un processus représentant plusieurs millions d'euros par an sur 17 marchés européens et plus de 200 fournisseurs. Proposition d'architecture IA soumise au comité innovation.",
    org: "Manutan Group",
    date: "2026",
    tags: ["Process", "AI-architecture", "Multi-market"],
    tldr: "Analyse end-to-end d'un processus Trade Marketing représentant plusieurs millions d'euros par an sur 17 marchés européens et plus de 200 fournisseurs. Proposition d'une architecture IA soumise au comité innovation.",
    meta: [
      {
        label: "Context",
        value: "Manutan Group · Programme d'innovation interne",
      },
      { label: "Period", value: "2026" },
      {
        label: "Role",
        value: "Cartographie process, chiffrage friction, architecture IA",
      },
      { label: "Status", value: "En cours d'arbitrage comité innovation" },
    ],
    sections: [
      {
        heading: "Le contexte",
        blocks: [
          {
            type: "p",
            text: "Le processus Trade Marketing chez Manutan Group orchestre les campagnes promotionnelles co-financées avec les fournisseurs sur 17 marchés européens. Volume annuel : plusieurs millions d'euros. Fournisseurs impliqués : plus de 200. Interlocuteurs transverses : marketing, sales, product, subsidiaries locales.",
          },
          {
            type: "p",
            text: "Le processus fonctionne, mais avec une complexité opérationnelle croissante et des points de friction identifiés par les équipes terrain.",
          },
        ],
      },
      {
        heading: "La démarche",
        blocks: [
          {
            type: "p",
            text: "J'ai construit une cartographie complète du processus en trois étapes :",
          },
          {
            type: "ol",
            items: [
              "Interviews qualitatives avec les acteurs (équipes centrales, subsidiaries, ops fournisseurs) pour identifier le processus tel qu'il est vécu, pas seulement tel qu'il est documenté.",
              "Reconstitution du workflow réel avec ses points de décision, ses handovers entre équipes, ses systèmes touchés.",
              "Chiffrage des frictions détectées, en volume et en temps consommé.",
            ],
          },
        ],
      },
      {
        heading: "Les frictions détectées",
        blocks: [
          {
            type: "p",
            text: "Deux frictions majeures ont émergé du diagnostic :",
          },
          {
            type: "ul",
            items: [
              "Une majorité des réservations de campagnes ne contenaient pas la référence produit au moment de la saisie initiale, forçant les équipes à revenir en aval pour compléter l'information.",
              "Plus d'une centaine d'heures par an étaient consommées en ressaisie manuelle entre systèmes non connectés, avec un taux d'erreur associé non nul.",
            ],
          },
          {
            type: "p",
            text: "Ces deux frictions ont un point commun : elles proviennent de moments où l'information existe déjà quelque part dans le système, mais n'est pas connectée au bon endroit au bon moment.",
          },
        ],
      },
      {
        heading: "L'architecture IA proposée",
        blocks: [
          {
            type: "p",
            text: "Plutôt que d'automatiser la saisie (approche RPA classique), j'ai proposé une architecture IA qui traite les frictions à la source :",
          },
          {
            type: "ul",
            items: [
              "Un agent IA en interface d'entrée du processus, capable de suggérer automatiquement les références produits manquantes en croisant la nature de la campagne, le fournisseur et l'historique.",
              "Une couche d'orchestration entre les systèmes, où l'IA sert de traducteur contextuel plutôt que de simple pipe.",
              "Un système de contrôle humain en boucle courte pour les cas ambigus, garantissant la qualité sans bloquer le flux.",
            ],
          },
          {
            type: "p",
            text: "Le dossier a été soumis au comité innovation Manutan. Statut : arbitrage en cours.",
          },
        ],
      },
      {
        heading: "Ce que j'en retiens",
        blocks: [
          { type: "p", text: "Trois apprentissages :" },
          {
            type: "ul",
            items: [
              "L'analyse process est un préalable non négociable à toute proposition IA. Sans cartographie honnête du réel, on automatise un processus imaginé et non le processus vécu.",
              "La friction chiffrée est bien plus persuasive que la friction ressentie. Un pourcentage de réservations incomplètes a plus de poids en comité que \"c'est compliqué\".",
              "L'IA n'est pas toujours la meilleure réponse. Pour être défendable, la proposition doit démontrer que l'IA fait ce qu'un système déterministe ne peut pas faire - sinon on empile de la complexité.",
            ],
          },
        ],
      },
    ],
    cta: {
      label: "Voir la suite : le contrôle après mise en ligne →",
      href: "/projects/quality-control",
    },
    seo: {
      title: "Automatisation IA d'un processus Trade Marketing multi-pays - Théo Noyon",
      description:
        "Cartographie end-to-end et architecture IA d'un processus multi-pays chez Manutan Group. Comité innovation.",
    },
  },
  {
    slug: "quality-control",
    tag: "Quality control",
    title: "Automatiser le contrôle de la mise en ligne des animations trade",
    summary:
      "Un navigateur piloté vérifie que les animations vendues aux fournisseurs sont bien en ligne et signale les anomalies. Conçu seul, pilote validé, déployé sur les 17 sites e-commerce du groupe.",
    org: "Manutan Group",
    date: "2026",
    tags: ["Automation", "Quality-control", "AI-prototyping"],
    tldr: "Automatisation du contrôle de ≈ 1 000 animations trade par an, soit plusieurs millions d'euros de contributions fournisseurs : ≈ 81 % de temps de contrôle en moins et des anomalies détectées dès la mise en ligne. Conçu seul, pilote validé, déployé sur les 17 sites e-commerce du groupe.",
    meta: [
      { label: "Context", value: "Manutan Group · Trade Marketing" },
      { label: "Period", value: "2026" },
      {
        label: "Role",
        value: "Cadrage du besoin, conception du workflow, prototypage IA",
      },
      {
        label: "Status",
        value: "Pilote validé, déployé sur les 17 sites e-commerce du groupe",
      },
    ],
    sections: [
      {
        heading: "Le contexte",
        blocks: [
          {
            type: "p",
            text: "Ce projet prolonge la cartographie du processus Trade Marketing, qui couvre le parcours d'une animation jusqu'à sa mise en ligne. Celui-ci couvre l'après : contrôler que les animations vendues aux fournisseurs sont réellement en ligne.",
          },
          {
            type: "p",
            text: "Carrousels produits sponsorisés, bannières catégorie, packs, logos menu, pages marque : ces animations représentent plusieurs millions d'euros de contributions fournisseurs par an, soit environ 1 000 animations.",
          },
        ],
        cta: {
          label: "Voir la cartographie du processus →",
          href: "/projects/automation-ia",
        },
      },
      {
        heading: "Le problème",
        blocks: [
          {
            type: "p",
            text: "Prouver qu'une animation est en ligne se faisait à la main, en une suite d'étapes répétées pour chaque animation :",
          },
          {
            type: "ol",
            items: [
              "Trouver la page et attendre son chargement.",
              "Refuser les cookies.",
              "Cliquer chaque position du carrousel.",
              "Capturer, encadrer, nommer et ranger la preuve.",
            ],
          },
          {
            type: "p",
            text: "Ce contrôle était lent, et surtout tardif. Quand on découvre qu'une animation n'a jamais été activée, il faut la reporter. Ces reports s'accumulent en backlog tout au long de l'année.",
          },
        ],
      },
      {
        heading: "La solution",
        blocks: [
          {
            type: "p",
            text: "J'ai prototypé avec Claude un navigateur piloté qui reproduit le contrôle manuel, de bout en bout :",
          },
          { type: "figure", figure: "quality-control-workflow" },
          {
            type: "p",
            text: "L'outil produit des captures nommées selon une convention et un récapitulatif avec les URLs et un statut. Il signale les anomalies au lieu de livrer une capture vide : un contrôle qui ne trouve rien doit le dire.",
          },
          {
            type: "p",
            text: "Seul prérequis : disposer de l'URL de chaque animation, là où elle est intégrée. L'objectif est de la récupérer automatiquement depuis les données internes plutôt que de la faire saisir à la main.",
          },
        ],
      },
      {
        heading: "Les résultats",
        blocks: [
          {
            type: "p",
            text: "Le pilote a porté sur un site et 55 animations. Il a détecté 9 anomalies, soit environ 16 % de l'échantillon. Validé par l'équipe, l'outil a ensuite été déployé sur les 17 sites e-commerce du groupe.",
          },
          {
            type: "p",
            text: "Sur environ 1 000 animations par an :",
          },
          {
            type: "ul",
            items: [
              "Environ 10 minutes par animation à la main, moins de 2 minutes automatisé.",
              "Environ 167 heures de contrôle par an à la main, contre environ 31 heures automatisé.",
              "Environ 135 heures gagnées par an, soit environ 17 jours de travail (≈ 81 %).",
              "Environ 160 anomalies par an repérées par l'outil.",
            ],
          },
          {
            type: "p",
            text: "Le bénéfice clé n'est pas le temps gagné, c'est la détection plus précoce. Une animation non activée repérée à la mise en ligne, et non des semaines plus tard, évite un report et freine l'accumulation du backlog sur l'année.",
          },
        ],
      },
      {
        heading: "Ce que j'en retiens",
        blocks: [
          { type: "p", text: "Trois apprentissages :" },
          {
            type: "ul",
            items: [
              "Le bon indicateur n'est pas toujours le plus visible. Le temps gagné se chiffre facilement, mais c'est la détection au bon moment qui change le quotidien des équipes.",
              "Un outil de contrôle doit savoir dire qu'il n'a rien trouvé. Une anomalie signalée a plus de valeur qu'une capture vide livrée sans alerte.",
              "Un pilote court et mesuré convainc mieux qu'une présentation. Un site et 55 animations ont suffi à faire valider le déploiement sur les 17 sites.",
            ],
          },
        ],
      },
    ],
    seo: {
      title: "Automatiser le contrôle des animations trade - Théo Noyon",
      description:
        "Un navigateur piloté qui vérifie la mise en ligne de ≈ 1 000 animations trade par an chez Manutan Group. Pilote validé, déployé sur 17 sites.",
    },
  },
  {
    slug: "agent-ia",
    tag: "AI in production",
    title: "Un agent IA dans le workflow d'une Content Factory Groupe",
    summary:
      "Développement d'un agent IA (Claude, GPT) intégré au workflow de production content, réduisant les allers-retours entre équipes d'environ 1h par brief.",
    org: "Manutan Group",
    date: "2026",
    tags: ["AI", "Workflow-automation", "Content"],
    tldr: "Réduction d'environ 1h par brief content grâce à un agent IA (Claude, GPT) intégré au workflow transverse d'une équipe marketing multi-pays.",
    meta: [
      { label: "Context", value: "Manutan Group · Équipe Go-To-Market" },
      { label: "Period", value: "2026" },
      { label: "Role", value: "Développement & intégration" },
      { label: "Stack", value: "Claude, GPT, prompt engineering, Notion" },
    ],
    sections: [
      {
        heading: "Le contexte",
        blocks: [
          {
            type: "p",
            text: "La Content Factory de Manutan Group produit l'ensemble du contenu marketing déployé sur 17 marchés européens. Elle sert plusieurs équipes en amont : marketing produit, e-merchandising, communication interne, GTM.",
          },
          {
            type: "p",
            text: "Chaque brief part d'un émetteur (par exemple un Chef de Produit) et arrive à la Content Factory qui produit le livrable (fiche produit, landing page, contenu campagne). Entre les deux : une phase itérative d'allers-retours pour clarifier la demande, valider les intentions, préciser les livrables attendus.",
          },
        ],
      },
      {
        heading: "Le problème",
        blocks: [
          {
            type: "p",
            text: "Chaque brief perdait en moyenne une heure en allers-retours de clarification avant que la Content Factory n'ait la matière suffisante pour produire.",
          },
          {
            type: "p",
            text: "À l'échelle du volume de briefs traités mensuellement, ce temps se cumulait en une friction opérationnelle mesurable. Le problème n'était pas la qualité des briefs - c'était la structure des briefs. Les émetteurs remplissaient des templates statiques qui n'anticipaient pas les questions récurrentes de la Content Factory.",
          },
        ],
      },
      {
        heading: "L'approche",
        blocks: [
          {
            type: "p",
            text: "Plutôt que de refaire le template (approche déjà tentée), j'ai proposé un agent IA en amont du template : un assistant conversationnel qui questionne l'émetteur pour extraire l'intention complète du brief, puis génère un livrable structuré directement exploitable par la Content Factory.",
          },
          { type: "p", text: "Trois choix de conception clés :" },
          {
            type: "ul",
            items: [
              "Approche conversationnelle plutôt que formulaire à trous. L'agent pose des questions contextuelles, adapte ses relances à la nature du brief (produit, campagne, contenu éditorial).",
              "Prompt engineering itératif. Base de connaissances sur les typologies de briefs Manutan, guardrails sur les questions obligatoires, ton adapté au contexte pro.",
              "Sortie structurée. Le livrable généré suit la structure attendue par la Content Factory, ce qui évite le travail de reformatage en aval.",
            ],
          },
        ],
      },
      {
        heading: "L'impact",
        blocks: [
          {
            type: "p",
            text: "L'agent est en production sur le périmètre transverse Groupe. Les gains observés :",
          },
          {
            type: "ul",
            items: [
              "Environ 1h gagnée par brief en moyenne (moins d'allers-retours).",
              "Périmètre couvert : marketing, product, e-merchandising.",
              "Adoption progressive au sein des équipes émettrices.",
            ],
          },
        ],
      },
      {
        heading: "Ce que j'en retiens",
        blocks: [
          { type: "p", text: "Trois apprentissages transposables :" },
          {
            type: "ul",
            items: [
              "Le prompt engineering en contexte enterprise ne s'improvise pas. Il demande une connaissance fine des typologies internes et des non-dits organisationnels que l'IA doit apprendre à contourner.",
              "L'adoption compte autant que la qualité technique. Un agent parfait mais mal introduit reste sur l'étagère. J'ai passé autant de temps sur la conduite du changement que sur les prompts.",
              "L'IA générative appliquée au marketing n'est pas un gadget. Bien intégrée dans un workflow existant, elle produit un ROI temps immédiat et mesurable.",
            ],
          },
        ],
      },
    ],
    seo: {
      title: "Agent IA dans une Content Factory Groupe - Théo Noyon",
      description:
        "Développement d'un agent IA en production pour un workflow content marketing multi-pays chez Manutan Group.",
    },
  },
  {
    slug: "family-office",
    tag: "Personal AI tooling",
    title:
      "Family office personnel - architecture IA pour la gestion patrimoniale",
    summary:
      "Conception d'une architecture conversationnelle avec Claude pour piloter mes décisions patrimoniales : mandat clair, roadmap, protocoles comportementaux, garde-fous. Projet documenté par Le Figaro.",
    org: "Projet personnel",
    date: "2026",
    tags: ["AI-tooling", "Methodology", "Personal-project"],
    tldr: "Conception d'une architecture conversationnelle avec Claude pour piloter mes décisions patrimoniales. Mandat clair, roadmap, protocoles comportementaux, garde-fous contre les biais de l'IA. Projet documenté dans Le Figaro Champs Libres.",
    meta: [
      { label: "Context", value: "Projet personnel" },
      { label: "Period", value: "2026" },
      {
        label: "Role",
        value: "Conception méthodologique, prompt engineering, garde-fous",
      },
      {
        label: "Stack",
        value: "Claude, prompt engineering, méthodologie patrimoniale",
      },
    ],
    note: "Ce case study présente la démarche méthodologique. Aucune donnée patrimoniale personnelle n'y figure.",
    sections: [
      {
        heading: "Le contexte",
        blocks: [
          {
            type: "p",
            text: "En tant que jeune actif, j'avais trois contraintes qui rendaient compliquée la gestion patrimoniale classique :",
          },
          {
            type: "ul",
            items: [
              "Pas d'accès à un conseiller en gestion de patrimoine dédié (les CGP ciblent les patrimoines établis).",
              "Un besoin d'arbitrer régulièrement entre épargne, placements et objectifs long terme.",
              "Une conviction que la méthode comptait plus que les montants.",
            ],
          },
          {
            type: "p",
            text: "Plutôt que de me rabattre sur des conseils fragmentés d'influenceurs finance ou des contenus produits bancaires, j'ai choisi de construire ma propre méthode avec un copilote IA.",
          },
        ],
      },
      {
        heading: "Le problème",
        blocks: [
          {
            type: "p",
            text: "Les outils grand public de gestion de patrimoine partagent trois défauts :",
          },
          {
            type: "ul",
            items: [
              "Ils sont réactifs plutôt que méthodologiques. Ils suivent ce que l'utilisateur a fait, mais ne l'aident pas à décider ce qu'il doit faire.",
              "Ils ne gèrent pas les biais comportementaux. Vendre après une baisse, acheter sur un pic, se laisser emporter par une mode - aucun outil ne protège activement contre ça.",
              "Ils ne personnalisent pas la décision. Les règles sont génériques, pas calibrées sur les objectifs de vie de l'utilisateur.",
            ],
          },
          {
            type: "p",
            text: "Mon pari : une architecture conversationnelle avec un LLM bien cadré peut traiter ces trois défauts simultanément, à condition d'être conçue avec rigueur.",
          },
        ],
      },
      {
        heading: "L'approche",
        blocks: [
          {
            type: "p",
            text: "J'ai construit l'architecture autour de quatre blocs méthodologiques :",
          },
          {
            type: "ol",
            items: [
              {
                title: "Un mandat clair.",
                text: "Un prompt structuré qui définit : qui je suis financièrement, mes horizons temporels, mes objectifs long terme, mes contraintes de risque, mes principes non négociables. Ce mandat est le \"contrat\" avec l'IA - il cadre toutes les conversations suivantes.",
              },
              {
                title: "Une roadmap patrimoniale.",
                text: "Un document structuré que j'ai co-construit avec Claude : objectifs à 1 an, 5 ans, 10 ans ; priorités d'allocation ; règles de rebalancing. Révisée tous les trimestres.",
              },
              {
                title: "Des protocoles comportementaux.",
                text: "Des \"variables critiques\" documentées : qu'est-ce qui déclenche un arbitrage ? Quels sont les seuils psychologiques à surveiller ? Quelles sont les décisions à prendre à froid et quelles sont les décisions à retarder par principe ?",
              },
              {
                title: "Des garde-fous explicites.",
                text: "L'IA est consciente qu'elle peut halluciner, être victime de biais de confirmation, ou pousser à des décisions dangereuses. Elle est explicitement instruite de laisser place au doute, de signaler ses incertitudes, et de proposer de consulter un humain qualifié dès qu'un seuil de complexité est franchi.",
              },
            ],
          },
        ],
      },
      {
        heading: "Validation externe",
        blocks: [
          {
            type: "p",
            text: "Le projet a fait l'objet d'un portrait dans Le Figaro Champs Libres (17 septembre 2026), sous le titre \"À 25 ans, il gère son patrimoine avec une IA à 20 euros par mois\".",
          },
          {
            type: "p",
            text: "L'article confronte la démarche aux réserves de l'Autorité des marchés financiers sur l'usage de l'IA comme source de conseil financier - un point de vigilance qui a précisément nourri la conception des garde-fous.",
          },
        ],
        cta: { label: "Lire l'article Le Figaro →", href: "/press/figaro" },
      },
      {
        heading: "Ce que j'en retiens",
        blocks: [
          {
            type: "p",
            text: "Trois apprentissages directement transposables à mes autres projets IA :",
          },
          {
            type: "ul",
            items: [
              "La qualité du mandat initial détermine la qualité de toutes les sorties. Un prompt bien structuré, avec objectifs, contraintes et principes explicites, change radicalement la pertinence des réponses - bien plus que le choix du modèle.",
              "Le framing \"copilote\" plutôt qu'\"oracle\" est essentiel pour une IA bien utilisée. L'IA doit laisser place au doute, pas produire des certitudes. Ce framing s'applique au marketing autant qu'à la finance.",
              "Les méthodes se transfèrent. Mandat clair, roadmap, protocoles, garde-fous : ces quatre blocs que j'ai éprouvés sur ce projet personnel structurent désormais tous les workflows IA que je conçois en contexte pro.",
            ],
          },
        ],
      },
    ],
    seo: {
      title:
        "Family office personnel - architecture IA pour la gestion patrimoniale - Théo Noyon",
      description:
        "Conception d'une architecture conversationnelle avec Claude pour piloter mes décisions patrimoniales. Projet personnel documenté dans Le Figaro.",
    },
  },
  {
    slug: "esport-research",
    tag: "Academic research",
    title:
      "Sponsoring esport, relations parasociales et congruence sponsor-sponsee",
    summary:
      "Étude pilote quantitative sur les mécanismes d'efficacité du sponsoring esport (LEC, Karmine Corp, Razer). Note 18/20.",
    org: "KEDGE Business School",
    date: "Août 2026",
    tags: ["Research", "Esport", "Quantitative"],
    tldr: "Étude pilote quantitative sur les mécanismes d'efficacité du sponsoring dans l'écosystème esport, appliquée à des cas réels (LEC, Karmine Corp, Razer). Note : 18/20.",
    meta: [
      {
        label: "Context",
        value:
          "KEDGE Business School · Cours Business Research Skills & Methods",
      },
      { label: "Period", value: "Août 2026" },
      {
        label: "Role",
        value:
          "Conception recherche, revue de littérature, design instrument, pilote",
      },
      {
        label: "Deliverable",
        value: "Rapport académique 2 455 mots + questionnaire pilote testé",
      },
    ],
    sections: [
      {
        heading: "La question de recherche",
        blocks: [
          {
            type: "p",
            text: "Le sponsoring esport a explosé sur la décennie 2020, avec deux typologies distinctes de sponsors :",
          },
          {
            type: "ul",
            items: [
              "Sponsors endémiques : marques natives du secteur gaming (Razer, Logitech, périphériques, éditeurs).",
              "Sponsors non-endémiques : marques venant d'autres secteurs (banques, télécoms, alimentaire, mode) qui cherchent à toucher l'audience jeune et engagée de l'esport.",
            ],
          },
          {
            type: "p",
            text: "La littérature académique s'est peu penchée sur ce qui rend un sponsoring esport efficace, et surtout sur ce qui distingue l'efficacité perçue entre sponsors endémiques et non-endémiques.",
          },
          {
            type: "p",
            text: "Ma question : les relations parasociales entre l'audience et les joueurs/streamers modèrent-elles l'effet de la congruence perçue sponsor-sponsee sur l'efficacité du sponsoring ?",
          },
        ],
      },
      {
        heading: "Le cadre théorique",
        blocks: [
          {
            type: "p",
            text: "Le travail mobilise trois construits issus de la littérature :",
          },
          {
            type: "ul",
            items: [
              "La relation parasociale (PSR) : le lien unilatéral qu'un membre d'audience développe avec une figure médiatique. Concept ancien (Horton & Wohl, 1956) mais renouvelé par les streams live et le contenu asynchrone.",
              "La congruence sponsor-sponsee : le fit perçu entre la marque sponsor et l'entité sponsorisée (équipe, joueur, ligue).",
              "L'efficacité perçue du sponsoring : ce que l'audience croit que le sponsoring apporte à la marque et à l'entité sponsorisée.",
            ],
          },
          {
            type: "p",
            text: "L'hypothèse : la relation parasociale joue un rôle modérateur sur la relation entre congruence et efficacité. En clair : plus l'audience est attachée à un joueur, plus la congruence du sponsor devient déterminante dans la perception d'efficacité.",
          },
        ],
      },
      {
        heading: "Le design méthodologique",
        blocks: [
          {
            type: "p",
            text: "Étude quantitative par questionnaire (Google Forms) :",
          },
          {
            type: "ul",
            items: [
              "Échelle de Likert 5 points avec option neutre.",
              "Items inversés par bloc construit (PSR, congruence) pour détecter les réponses données sans attention.",
              "Filtre 18+ pour conformité RGPD.",
              "Le répondant nomme lui-même un sponsor réel qu'il connaît, plutôt que de réagir à un stimulus fictif imposé.",
              "Définition intégrée d'\"endémique\" dans la question, car le terme n'est pas familier à tous.",
            ],
          },
          {
            type: "p",
            text: "Instrument pilote testé sur 10 répondants recrutés via Discord (communautés gaming FR).",
          },
        ],
      },
      {
        heading: "Les résultats du pilote",
        blocks: [
          { type: "p", text: "Le pilote visait à valider trois choses :" },
          {
            type: "ul",
            items: [
              "Le branchement conditionnel du questionnaire fonctionne (un mineur ne peut pas continuer, un non-suiveur d'esport est routé vers la sortie).",
              "Les items sont compris tels qu'ils étaient formulés.",
              "Les données récoltées sont exploitables (pas de straight-lining, échantillon utilisable).",
            ],
          },
          {
            type: "p",
            text: "Les 10 réponses collectées ont validé le design instrumental. Une étude à échelle complète est faisable avec ce questionnaire.",
          },
        ],
      },
      {
        heading: "Ce que j'en retiens",
        blocks: [
          {
            type: "p",
            text: "Trois apprentissages transposables au marketing appliqué :",
          },
          {
            type: "ul",
            items: [
              "Le sponsoring esport ne fonctionne pas comme le sponsoring sportif traditionnel. Les mécanismes d'attachement (parasocial) sont différents, plus intenses, plus individualisés.",
              "La question de la congruence est plus complexe qu'un simple fit sectoriel. Un sponsor non-endémique peut être perçu comme congruent si son positionnement de marque résonne avec la culture esport.",
              "Pour les marques qui investissent dans l'esport (Razer, Karmine Corp, LEC sponsors), les enseignements pratiques sont directs : investir sur les figures qui génèrent le plus de parasocial, soigner la cohérence narrative plutôt que la cohérence sectorielle.",
            ],
          },
        ],
      },
    ],
    cta: {
      label: "Télécharger le rapport complet (PDF)",
      href: "/rapport-sponsoring-esport.pdf",
      download: "Theo-Noyon-Rapport-Sponsoring-Esport.pdf",
    },
    seo: {
      title:
        "Recherche appliquée : sponsoring esport & relations parasociales - Théo Noyon",
      description:
        "Étude pilote quantitative sur les mécanismes d'efficacité du sponsoring esport (LEC, Karmine Corp, Razer). KEDGE, 18/20.",
    },
  },
]

export function getProject(slug: Project["slug"]) {
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) throw new Error(`Unknown project: ${slug}`)
  return {
    project: projects[index],
    next: projects[(index + 1) % projects.length],
  }
}
