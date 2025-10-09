import Hero from '@/components/Hero'
import About from '@/components/About'
import CTA from '@/components/CTA'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <CTA />
    </div>
  );
}
