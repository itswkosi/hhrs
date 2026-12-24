import Link from 'next/link';
import Image from 'next/image';

const benefits = ['End-to-end research expertise', 'Flexible project-based or retainer support', 'Experience across the full research lifecycle', 'Clinical and research expertise', 'Research infrastructure without the overhead of a research team.'];

export default function WhyPartner() {
  return (
    <section className="why-section">
      <div className="container why-grid">
        <div className="why-copy">
          <h2>Why Partner With Us</h2>
          <p>HHRS combines clinical expertise, advanced research training, and more than ten years of experience supporting the development, implementation, management, and execution of clinical and health research projects.</p>
          <Link href="/about" className="button button-burgundy">Learn More About Us <span aria-hidden="true">→</span></Link>
          <p className="why-provide-intro">We provide you with:</p>
        </div>
        <div><ul className="benefits">{benefits.map((item) => <li key={item}><span className="check filled" aria-hidden="true">✓</span>{item}</li>)}</ul><p>We understand both the scientific and operational realities of conducting research and we work collaboratively with clients to provide practical, tailored solutions that move projects forward.</p></div>
        <div className="why-visual"><Image src="/images/digital-research.jpg" alt="Research professional working with digital data and documentation" fill sizes="(max-width: 900px) 100vw, 40vw" /></div>
      </div>
      <div className="container why-brand"><p>Research • Evidence • Impact</p><p>Research has the power to improve care, strengthen programs, and inform better decisions. We help clinicians, investigators, and healthcare organizations transform valuable research ideas into meaningful evidence and real-world impact</p></div>
    </section>
  );
}
