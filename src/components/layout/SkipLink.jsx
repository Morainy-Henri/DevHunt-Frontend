/** Lien d'évitement : permet d'atteindre le contenu au clavier sans parcourir la navigation. */
export function SkipLink({ targetId = "contenu" }) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
    >
      Aller au contenu
    </a>
  )
}
