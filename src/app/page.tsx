import Hero from '@/components/Hero'
import About from '@/components/About'
import Blog from '@/components/Blog'
import CTA from '@/components/CTA'
import Logos from '@/components/Logos'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <CTA />
      <Blog />
      <Logos />
      <Footer />
    </div>
  );
}
