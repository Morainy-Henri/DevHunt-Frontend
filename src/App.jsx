import { Suspense, lazy } from "react"
import { Routes, Route } from "react-router-dom"

import { ThemeProvider } from "@/components/theme/ThemeProvider"
import { RouteFallback } from "@/components/common/RouteFallback"
import { ScrollToTop } from "@/components/common/ScrollToTop"
import LandingPage from "./pages/LandingPage"

/**
 * Les pages applicatives sont chargées à la demande : la landing reste légère
 * pour les visiteurs qui n'iront jamais plus loin.
 */
const Dashboard = lazy(() => import("./pages/Dashboard"))
const MyProjects = lazy(() => import("./pages/MyProjects"))
const OpenProjects = lazy(() => import("./pages/OpenProjects"))
const NotFound = lazy(() => import("./pages/NotFound"))

function App() {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/mes-projets" element={<MyProjects />} />
          <Route path="/projets" element={<OpenProjects />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </ThemeProvider>
  )
}

export default App
