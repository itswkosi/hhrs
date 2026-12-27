import Link from 'next/link';
import Image from 'next/image';
import './contact-section.css';

export function ContactSection() {
  return (
    <section className="site-contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container site-contact">
        <div>
          <p className="eyebrow">Contact HHRS</p>
          <h2 id="contact-heading">Let&apos;s talk about your research project</h2>
        </div>
        <div className="site-contact-details">
          <div>
            <span>Email</span>
            <a href="mailto:concierge@hephzibahhrs.ca">concierge@hephzibahhrs.ca</a>
          </div>
          <div>
            <span>LinkedIn</span>
            <a className="button button-burgundy linkedin-button" href="https://www.linkedin.com/company/h-healthresearch-s/about/">Visit our LinkedIn profile</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Footer({ showContact = true }) {
  return (
    <>
    {showContact && <ContactSection />}
    <footer className="footer">
      <div className="container footer-grid">
        <Link href="/" className="footer-brand" aria-label="HHRS home"><Image src="/logo/hhrslogo.jpeg" alt="Hephzibah Health Research Solutions" width={160} height={77} /></Link>
        <p className="brand-line">Research <span>•</span> Evidence <span>•</span> Impact</p>
        <nav aria-label="Footer navigation"><Link href="/">Home</Link><Link href="/services">Services</Link><Link href="/about">About</Link><Link href="/research-needs-navigator">Research Needs Navigator</Link></nav>
      </div>
    </footer>
    </>
  );
}
