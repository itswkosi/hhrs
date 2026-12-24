import Image from 'next/image';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ServiceOverview from '../../components/ServiceOverview';
import ServiceDetail from '../../components/ServiceDetail';
import ServiceCTA from '../../components/ServiceCTA';
import './services.css';

export const metadata = {
  title: 'Services | Hephzibah Health Research Solutions',
  description: 'Research strategy, study development, analytics, digital solutions, knowledge translation, and research support.',
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="services-hero">
          <div className="container services-hero-grid">
            <div className="services-hero-copy">
              <p className="eyebrow">From concept to impact</p>
              <h1>Services</h1>
              <p>Whether you&apos;re exploring a research idea, preparing an ethics submission, launching a study, or translating findings into practice, we provide flexible support across the research lifecycle.</p>
            </div>
            <div className="services-hero-visual">
              <Image src="/images/hero-dashboard.jpg" alt="Laptop with research data dashboards and statistical charts" fill priority sizes="(max-width: 900px) 100vw, 52vw" />
              <div className="hero-curve teal" aria-hidden="true" />
              <div className="hero-curve gold" aria-hidden="true" />
              <div className="hero-curve burgundy" aria-hidden="true" />
            </div>
          </div>
        </section>
        <ServiceOverview />
        <ServiceDetail />
        <ServiceCTA />
      </main>
      <Footer />
    </>
  );
}
