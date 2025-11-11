import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import SubjectButtons from "@/components/subject-buttons"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-hidden">
      <Header />
      <HeroSection />
      <SubjectButtons />
      <Footer />
    </main>
  )
}
