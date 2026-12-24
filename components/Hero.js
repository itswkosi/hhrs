import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Research support • strategy • evidence</p>
          <h1>Research expertise without the overhead of a research team.</h1>
          <p className="hero-lead">Hephzibah Health Research Solutions serves as the outsourced research office for clinicians, clinics, healthcare organizations, and investigators who want to conduct high-quality research without building and maintaining an internal research team.</p>
          <p className="hero-lead">We provide flexible, end-to-end research support that helps clients move research from concept to impact.</p>
          <div className="hero-actions">
            <Link href="/services" className="button button-burgundy">Explore Our Services <span aria-hidden="true">→</span></Link>
            <Link href="/contact#contact" className="button button-outline">Book a Discovery Call</Link>
          </div>
        </div>
        <div className="hero-visual">
          <Image src="/images/hero-dashboard.jpg" alt="Laptop displaying research analytics, charts, and dashboards" fill priority sizes="(max-width: 900px) 100vw, 52vw" />
          <div className="hero-accent" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
