import { useEffect } from "react"
import { useLocation } from "react-router-dom"

/**
 * Remet la page en haut à chaque changement de route.
 * Sans cela, on arrive au milieu d'une page après avoir scrollé sur la précédente.
 * Les ancres (#section) sont laissées au navigateur.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname, hash])

  return null
}
