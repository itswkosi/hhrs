import Image from 'next/image';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import './about.css';

export const metadata = {
  title: 'About & Contact | Hephzibah Health Research Solutions',
  description: 'Learn about our approach to research support and contact Hephzibah Health Research Solutions.',
};

const benefits = [
  'Clinical and healthcare expertise',
  'Advanced research training',
  'End-to-end research support',
  'Operational research experience',
  'Flexible engagement models',
  'A practical focus on implementation and impact',
];

function AboutHero() {
  return (
    <section className="about-hero">
      <div className="container about-hero-grid">
        <div className="about-hero-copy">
          <p className="eyebrow">About HHRS</p>
          <h1>About Hephzibah Health Research Solutions</h1>
          <p className="about-hero-subtitle">Research Expertise Built on Clinical and Research Experience</p>
          <div className="about-gold-rule" aria-hidden="true" />
          <p>Hephzibah Health Research Solutions was founded to help clinicians, investigators, and healthcare organizations overcome the barriers that often prevent valuable research ideas from becoming completed studies and meaningful evidence.</p>
          <p>HHRS was created to bridge this gap by offering flexible research expertise and operational support across the research lifecycle. Our goal is simple: to help clients move research from concept to impact.</p>
          <a href="#approach" className="button button-burgundy">Learn More About Our Approach <span aria-hidden="true">→</span></a>
        </div>
        <div className="about-hero-visual">
          <Image src="/images/digital-research.jpg" alt="Laptop displaying a data analytics dashboard" fill priority sizes="(max-width: 760px) 100vw, 48vw" />
        </div>
      </div>
    </section>
  );
}

function OurApproach() {
  return (
    <section className="about-approach" id="approach" aria-labelledby="approach-heading">
      <div className="container about-approach-grid">
        <div className="about-approach-visual">
          <Image src="/images/research-tips.jpg" alt="Pen and notes representing research planning and documentation" fill sizes="(max-width: 760px) 100vw, 42vw" />
        </div>
        <div className="about-approach-copy">
          <h2 id="approach-heading">Our Approach</h2>
          <p>At HHRS, we believe that research should be both rigorous and practical.</p>
          <p>We work collaboratively with clinicians, healthcare organizations, and investigators to understand their goals, identify the support they need, and provide tailored solutions that help move projects forward efficiently and effectively.</p>
          <p>Whether a client is refining a research concept, preparing an ethics submission, developing research infrastructure, recruiting participants, analyzing data, or preparing findings for publication, our role is to provide the expertise and support needed to advance the work.</p>
        </div>
      </div>
    </section>
  );
}

function AboutWhyPartner() {
  return (
    <section className="about-partner" aria-labelledby="partner-heading">
      <div className="container about-partner-grid">
        <div className="about-partner-copy">
          <h2 id="partner-heading">Why Partner With Us?</h2>
          <p className="about-benefits-intro">Our clients benefit from:</p>
          <ul className="about-benefits">
            {benefits.map((benefit) => <li key={benefit}><span aria-hidden="true">✓</span>{benefit}</li>)}
          </ul>
          <p>Most importantly, we understand the realities facing healthcare organizations and investigators who want to conduct research without the cost of building and maintaining a dedicated research team. Research activity naturally fluctuates throughout the lifecycle of the project, with periods of intensive work often followed by periods of waiting for approvals, recruitment or other milestones.</p>
          <p>With our flexible engagement model, our clients can access research expertise and operational support they need, when they need it, ensuring projects continue to move forward efficiently while resources are used strategically.</p>
        </div>
        <div className="about-partner-visual">
          <Image src="/images/articles.jpg" alt="Colleagues reviewing documents together at a table" fill sizes="(max-width: 760px) 100vw, 42vw" />
        </div>
      </div>
    </section>
  );
}

function OurCommitment() {
  return (
    <section className="about-commitment" aria-labelledby="commitment-heading">
      <div className="container">
        <div className="about-commitment-panel">
          <div className="about-commitment-copy">
            <h2 id="commitment-heading">Our Commitment</h2>
            <p>We are committed to helping clinicians, investigators, and healthcare organizations build research capacity and transform valuable research ideas into meaningful evidence that advances knowledge, informs practice, drives innovation, and improves healthcare delivery.</p>
            <p className="about-closing">Because every important research idea deserves the opportunity to make an impact.</p>
          </div>
          <div className="about-commitment-art">
            <svg viewBox="0 0 120 140" fill="none" aria-hidden="true">
              <path d="M43 101h34M45 110h30M50 119h20M54 127h12M60 9v-7M21 25l-6-5M99 25l6-5M13 57H4m112 0h-9M25 86l-7 6m77-6 7 6" />
              <path d="M39 98c0-15-17-20-17-41a38 38 0 0 1 76 0c0 21-17 26-17 41H39Z" />
              <path d="M51 98 46 62c-1-6 4-8 8-4l6 6 6-6c4-4 9-2 8 4l-5 36" />
            </svg>
            <p>Research <span>•</span> Evidence <span>•</span> Impact</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHero />
        <OurApproach />
        <AboutWhyPartner />
        <OurCommitment />
      </main>
      <Footer />
    </>
  );
}