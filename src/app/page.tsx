import Hero from '@/components/Hero'
import About from '@/components/About'
import Blog from '@/components/Blog'
import CTA from '@/components/CTA'
import SecondCTA from '@/components/SecondCTA'
import Contact from '@/components/Contact'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <CTA />
      <Blog />
      <SecondCTA />
      <Contact />
      <FAQ />
      <Footer />
    </div>
  );
}
