import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import PainPoints from '../components/PainPoints';
import ResearchLifecycle from '../components/ResearchLifecycle';
import ServiceCards from '../components/ServiceCards';
import WhyPartner from '../components/WhyPartner';
import ResearchNeedsIntro from '../components/ResearchNeedsIntro';
import { ResearchOffice, FlexibleEngagement } from '../components/ResearchOffice';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PainPoints />
        <ResearchOffice />
        <ResearchLifecycle />
        <ServiceCards />
        <WhyPartner />
        <FlexibleEngagement />
        <ResearchNeedsIntro />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
