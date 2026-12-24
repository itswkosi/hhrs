import Link from 'next/link';

const overview = [
  ['strategy', 'Research Concept and Feasibility', 'Support for developing research questions, assessing feasibility, and planning the path forward.', 'research-concept'],
  ['visual', 'Study Development and Research Infrastructure', 'Building the foundation needed to launch and conduct high-quality research.', 'study-development'],
  ['support', 'Research Operations & Coordination', 'Providing ongoing operational support to keep research activities moving forward.', 'research-operations'],
  ['analytics', 'Analytics & Evidence Generation', 'Transforming data into evidence through rigorous analysis and interpretation.', 'analytics-evidence'],
  ['knowledge', 'Knowledge Translation & Dissemination', 'Communicating findings to researchers, clinicians, healthcare organizations, participants, and community partners.', 'knowledge-translation'],
  ['digital', 'Impact', 'Developing outputs that advances knowledge, informs practice, drives innovation, and improves healthcare delivery.', 'outcome-evaluation'],
];

function OverviewIcon({ type }) {
  const paths = {
    strategy: 'M12 3a9 9 0 109 9M12 3v9h9M8 15l3-3 3 2 4-5',
    analytics: 'M3 21V10h4v11H3zm7 0V4h4v17h-4zm7 0V7h4v14h-4z',
    visual: 'M3 4h18v13H3V4zm5 17h8m-4-4v4',
    digital: 'M8 9l-4 3 4 3m8-6l4 3-4 3m-3-8l-2 10',
    knowledge: 'M12 5C9 3 5 3 2 5v15c3-2 7-2 10 0m0-15c3-2 7-2 10 0v15c-3-2-7-2-10 0V5z',
    support: 'M8 12l3 3 5-6M12 21s-8-4.8-8-11.1A4.9 4.9 0 0112 6.7a4.9 4.9 0 018 3.2C20 16.2 12 21 12 21z',
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[type]} /></svg>;
}

export default function ServiceOverview() {
  return (
    <section className="services-overview" id="our-services">
      <div className="container">
        <div className="service-section-heading"><span /><h2>Our Research Services</h2><span /></div>
        <div className="service-overview-grid">
          {overview.map(([icon, title, description, anchor]) => (
            <Link href={`#${anchor}`} className="service-overview-card" key={title}>
              <span className="overview-icon"><OverviewIcon type={icon} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="card-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
