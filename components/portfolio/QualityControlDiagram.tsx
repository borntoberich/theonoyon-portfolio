/** Schéma du workflow de contrôle des animations trade (case study Quality control). */

const steps = [
  {
    title: "Liste des pages",
    text: "Une URL par animation, là où elle est intégrée",
  },
  {
    title: "Ouverture de la page",
    text: "Refus des cookies, attente du chargement",
  },
  { title: "Parcours du carrousel", text: "Clic sur chaque position" },
  { title: "Repérage de l'animation", text: "Sur la page entière" },
]

const outcomes = [
  {
    title: "Animation trouvée",
    items: [
      "Encadrée en rouge",
      "Capture nommée selon la convention",
      "Ajout au récapitulatif : URL et statut",
    ],
  },
  {
    title: "Animation absente",
    items: [
      "Anomalie signalée",
      "Pas de capture vide",
      "Ajout au récapitulatif : URL et statut",
    ],
  },
]

function Arrow() {
  return (
    <div
      aria-hidden="true"
      className="flex justify-center py-1.5 font-mono text-[13px] text-muted-foreground"
    >
      ↓
    </div>
  )
}

export function QualityControlDiagram() {
  return (
    <figure className="my-2">
      <ol
        aria-label="Étapes du contrôle automatisé"
        className="rounded-lg border border-border p-4 sm:p-6"
      >
        {steps.map((step, i) => (
          <li key={step.title}>
            {i > 0 && <Arrow />}
            <div className="grid grid-cols-[2rem_1fr] rounded-md border border-border bg-card px-4 py-3">
              <span
                aria-hidden="true"
                className="pt-[0.15em] font-mono text-[13px] text-accent-text"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-[15px] font-medium">
                  {step.title}
                </span>
                <span className="block text-sm text-muted-foreground">
                  {step.text}
                </span>
              </span>
            </div>
          </li>
        ))}
        <li>
          <Arrow />
          <div className="grid gap-3 sm:grid-cols-2">
            {outcomes.map((outcome, i) => (
              <div
                key={outcome.title}
                className={
                  i === 0
                    ? "rounded-md border border-border bg-card px-4 py-3"
                    : "rounded-md border border-accent/60 bg-card px-4 py-3"
                }
              >
                <span
                  className={
                    i === 0
                      ? "block text-[15px] font-medium"
                      : "block text-[15px] font-medium text-accent-text"
                  }
                >
                  {outcome.title}
                </span>
                <ul className="mt-1.5 space-y-0.5 text-sm text-muted-foreground">
                  {outcome.items.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </li>
      </ol>
      <figcaption className="mt-3 font-mono text-[13px] tracking-[0.02em] text-muted-foreground">
        Workflow du contrôle automatisé, de la liste des pages au récapitulatif.
      </figcaption>
    </figure>
  )
}
