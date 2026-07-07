import { Navbar } from "@/components/landing/navbar"
import { HeroSection } from "@/components/landing/hero-section"
import { StatsSection } from "@/components/landing/stats-section"
import { RecentItemsSection } from "@/components/landing/recent-items-section"
import { HowItWorksSection } from "@/components/landing/how-it-works-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { FaqSection } from "@/components/landing/faq-section"
import { Footer } from "@/components/landing/footer"
import { ChatbotButton } from "@/components/landing/chatbot-button"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <RecentItemsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FaqSection />
      <Footer />
      <ChatbotButton />
    </main>
  )
}
