import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesOverview from "@/components/home/ServicesOverview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import WhyMazna from "@/components/home/WhyMazna";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesOverview />
      <FeaturedProjects />
      <WhyMazna />
      <Stats />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
