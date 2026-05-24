import { Hero } from '@/components/sections/Hero';
import { SocialProof } from '@/components/sections/SocialProof';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { FeaturedCaseStudy } from '@/components/sections/FeaturedCaseStudy';
import { Testimonials } from '@/components/sections/Testimonials';
import { FooterCTA } from '@/components/sections/FooterCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <ServicesGrid />
      <FeaturedCaseStudy />
      <Testimonials />
      <FooterCTA />
    </>
  );
}
