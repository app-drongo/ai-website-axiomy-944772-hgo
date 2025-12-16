import Hero from '@/components/sections/home/Hero'
import Socialproofbar from '@/components/sections/home/Socialproofbar'
import Process from '@/components/sections/home/Process'
import Features from '@/components/sections/home/Features'
import Interactivedemo from '@/components/sections/home/Interactivedemo'
import Templateshowcase from '@/components/sections/home/Templateshowcase'
import Pricing from '@/components/sections/home/Pricing'
import Testimonials from '@/components/sections/home/Testimonials'
import Faq from '@/components/sections/home/Faq'
import Cta from '@/components/sections/home/Cta'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="social-proof-bar">
        <Socialproofbar />
      </section>
      <section id="process">
        <Process />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="interactive-demo">
        <Interactivedemo />
      </section>
      <section id="template-showcase">
        <Templateshowcase />
      </section>
      <section id="pricing">
        <Pricing />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="faq">
        <Faq />
      </section>
      <section id="cta">
        <Cta />
      </section>
    </>
  )
}