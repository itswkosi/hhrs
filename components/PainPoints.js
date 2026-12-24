import Link from 'next/link';

export default function PainPoints() {
  return (
    <section className="pain-section" id="about">
      <div className="container pain-grid">
        <div>
          <h2>Does Any of This Sound Familiar?</h2>
          <ul className="check-grid">
            <li><span className="check">✓</span>No dedicated research staff</li>
            <li><span className="check">✓</span>Research projects competing with clinical and operational priorities</li>
            <li><span className="check">✓</span>Research projects delayed due to limited capacity</li>
            <li><span className="check">✓</span>Difficulty preparing ethics submissions</li>
            <li><span className="check">✓</span>Challenges recruiting participants</li>
            <li><span className="check">✓</span>Lack of support for data collection and data analysis</li>
            <li><span className="check">✓</span>Publication and dissemination demand</li>
          </ul>
        </div>
        <aside className="callout">
          <div className="bulb" aria-hidden="true">☼</div>
          <div><h3>Your research shouldn’t stall due to lack of a research team.</h3><div className="pain-actions"><Link href="/research-needs-navigator">Not sure what services you need, complete the Research Needs Assessment Tool</Link><Link href="/about#contact">Book a Discovery Call</Link><span>Download Capability Statement <small>(coming soon)</small></span></div></div>
        </aside>
      </div>
    </section>
  );
}
