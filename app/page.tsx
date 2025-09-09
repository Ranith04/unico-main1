import AnimatedSection from '@/components/AnimatedSection'
import CTA from '@/components/CTA'
 
import Features from '@/components/Features'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Testimonials from '@/components/Testimonials'
import TrustedBy from '@/components/TrustedBy'
import Vision from '@/components/Vision'
import WhoWeAre from '@/components/WhoWeAre'
import {
    bounceIn,
    fadeInLeft,
    fadeInRight,
    fadeInUp,
    slideInFromBottom,
    slideInFromTop
} from '@/utils/animations'

export default function Home() {
  return (
    <main>
      <Hero />
      <AnimatedSection variants={fadeInUp}>
        <WhoWeAre />
      </AnimatedSection>
      <AnimatedSection variants={slideInFromTop}>
        <Vision />
      </AnimatedSection>
      <AnimatedSection variants={fadeInRight}>
        <Services />
      </AnimatedSection>
      <AnimatedSection variants={bounceIn}>
        <Features />
      </AnimatedSection>
      <TrustedBy />
      <AnimatedSection variants={slideInFromBottom}>
        <Testimonials />
      </AnimatedSection>
      
      <AnimatedSection variants={fadeInLeft}>
        <CTA />
      </AnimatedSection>
    </main>
  )
}
