import Link from 'next/link';
import { DISCOVERY_CALL_HREF } from '../lib/links';

export default function FinalCTA() {
  return (
    <section className="cta-section">
      <div className="container cta-panel">
        <div><h2>Let’s Talk About Your Research Project</h2><p>Whether you&apos;re exploring an idea, preparing for an ethics submission, building research infrastructure, looking for support to manage an ongoing study, analyzing data or planning knowledge translation activities, we are here to support you.</p></div>
        <div className="cta-actions"><Link href={DISCOVERY_CALL_HREF} className="button button-burgundy">Book a Discovery Call</Link><Link href="/services" className="text-link">Visit our Services Page.</Link></div>
      </div>
    </section>
  );
}
