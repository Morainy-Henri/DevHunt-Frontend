import { Link } from "react-router-dom"

import { Button } from "./button"

/**
 * Bouton rendu comme un lien.
 * `nativeButton={false}` indique à Base UI que l'élément final n'est pas un
 * <button>, ce qui lui évite d'appliquer la sémantique clavier d'un bouton.
 *
 * Utiliser `to` pour la navigation interne (React Router) et `href` pour un
 * lien externe ou une ancre.
 */
export function ButtonLink({ to, href, children, ...props }) {
  const element = to ? <Link to={to} /> : <a href={href} />

  return (
    <Button render={element} nativeButton={false} {...props}>
      {children}
    </Button>
  )
}
