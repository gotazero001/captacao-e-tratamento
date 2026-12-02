import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { SystemSection } from "@/components/system-section"
import { WaterSimulation } from "@/components/water-simulation"
import { AcademicSection } from "@/components/academic-section"
import { BnccSection } from "@/components/bncc-section"
import { ChatSection } from "@/components/chat/chat-section"
import { ConclusionSection } from "@/components/conclusion-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Header />
      <HeroSection />
      <SystemSection />
      <WaterSimulation />
      <AcademicSection />
      <BnccSection />
      <ChatSection />
      <ConclusionSection />
      <Footer />
    </main>
  )
}

 
