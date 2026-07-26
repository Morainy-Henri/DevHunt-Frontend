import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { SkipLink } from "@/components/layout/SkipLink"
import { Hero } from "@/components/landing/Hero"
import { Problem } from "@/components/landing/Problem"
import { HowItWorks } from "@/components/landing/HowItWorks"
import { Features } from "@/components/landing/Features"
import { Handover } from "@/components/landing/Handover"
import { Faq } from "@/components/landing/Faq"
import { FinalCta } from "@/components/landing/FinalCta"

function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <Navbar />
      <main id="contenu" className="flex-1">
        <Hero />
        <Problem />
        <HowItWorks />
        <Features />
        <Handover />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
