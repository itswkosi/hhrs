import Link from 'next/link';
import Image from 'next/image';
import { DISCOVERY_CALL_HREF } from '../lib/links';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-visual" aria-hidden="true">
        <Image src="/images/hero-dashboard.jpg" alt="" fill priority sizes="100vw" />
      </div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">Research. Evidence. Impact.</p>
          <h1>Research expertise without the overhead of a research team.</h1>
          <p className="hero-lead">Hephzibah Health Research Solutions serves as the outsourced research office for clinicians, clinics, healthcare organizations, and investigators who want to conduct high-quality research without building and maintaining an internal research team.</p>
          <p className="hero-lead">We provide flexible, end-to-end research support that helps clients move research from concept to impact.</p>
          <div className="hero-actions">
            <Link href="/services" className="button button-burgundy">Explore Our Services <span aria-hidden="true">→</span></Link>
            <Link href={DISCOVERY_CALL_HREF} className="button button-outline">Book a Discovery Call</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
