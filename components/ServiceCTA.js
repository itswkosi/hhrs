import Link from 'next/link';

export const DISCOVERY_CALL_HREF = '/about#contact';

export default function ServiceCTA() {
  return (
    <>
      <section className="navigator-cta" aria-labelledby="navigator-title">
        <div className="container navigator-panel">
          <div className="navigator-icon" aria-hidden="true"><span /><i /><b>?</b></div>
          <div className="navigator-copy"><p className="eyebrow">Find the right starting point</p><h2 id="navigator-title">Not Sure Which Service You Need or Where to Start?</h2><p>Whether you have a research idea, an active study, existing data, or a completed project that needs dissemination, we can help identify the level of support that best fits your needs.</p></div>
          <Link href="/research-needs-navigator" className="button button-burgundy">Explore the Research Needs Navigator <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="closing-cta" aria-labelledby="closing-title">
        <div className="container closing-panel">
          <div><p className="eyebrow">Start a conversation</p><h2 id="closing-title">Not Sure Which Service You Need or Where to Start?</h2><p>Whether you have a research idea, an active study, existing data, or a completed project that needs dissemination, we can help identify the level of support that best fits your needs.</p></div>
          <div className="closing-action"><Link href={DISCOVERY_CALL_HREF} className="button button-burgundy">Book a Discovery Call</Link><p>Let&apos;s discuss your project and explore how Hephzibah Health Research Solutions can help move your research from concept to impact.</p></div>
        </div>
      </section>
    </>
  );
}
