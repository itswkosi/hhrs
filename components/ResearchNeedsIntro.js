import Link from 'next/link';
import './research-needs-intro.css';

const highlights = [
  'Complete a short, guided assessment',
  'Identify services suited to your needs',
  'Receive personalized recommendations',
  'Download your Research Needs Summary',
  'Prepare for a focused discovery call',
];

export default function ResearchNeedsIntro() {
  return (
    <section className="needs-intro" aria-labelledby="needs-intro-heading">
      <div className="container needs-intro-panel">
        <div>
          <p className="eyebrow">Research Needs Navigator</p>
          <h2 id="needs-intro-heading">Not Sure Where to Begin?</h2>
          <h3>Find the Right Research Support for Your Needs</h3>
          <p>Every research project is different, and knowing where to begin isn&apos;t always straightforward.</p>
          <p>Our Research Needs Navigator helps you clarify your research needs, identify suitable services, and explore the support available to move your project forward.</p>
          <p>Answer a few simple questions and receive personalized recommendations to guide your next steps.</p>
          <Link href="/research-needs-navigator" className="button button-burgundy">Explore My Research Needs <span aria-hidden="true">→</span></Link>
          <p className="needs-intro-note">Takes approximately 3–5 minutes. No commitment required.</p>
        </div>
        <div className="needs-intro-highlights">
          <p className="eyebrow">A clearer path forward</p>
          <ul>{highlights.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}