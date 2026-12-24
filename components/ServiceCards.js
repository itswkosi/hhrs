import Link from 'next/link';

const services = [
  ['bulb', 'Research Concept and Feasibility', 'Support for developing research questions, assessing feasibility, and planning the path forward.', 'research-concept'],
  ['screen', 'Study Development and Research Infrastructure', 'Building the foundation needed to launch and conduct high-quality research.', 'study-development'],
  ['handshake', 'Research Operations & Coordination', 'Providing ongoing operational support to keep research activities moving forward.', 'research-operations'],
  ['bars', 'Analytics & Evidence Generation', 'Transforming data into evidence through rigorous analysis and interpretation.', 'analytics-evidence'],
  ['book', 'Knowledge Translation & Dissemination', 'Communicating findings to researchers, clinicians, healthcare organizations, participants, and community partners.', 'knowledge-translation'],
  ['code', 'Impact', 'Developing outputs that advances knowledge, informs practice, drives innovation, and improves healthcare delivery.', 'outcome-evaluation'],
];

function Icon({ type }) {
  const icons = {
    bulb: 'M9 18h6M9 21h6M12 2a7 7 0 00-4 12c1 1 1 2 1 4h6c0-2 0-3 1-4a7 7 0 00-4-12z',
    bars: 'M3 21V10h4v11H3zm7 0V4h4v17h-4zm7 0V7h4v14h-4z',
    screen: 'M3 4h18v13H3V4zm5 17h8m-4-4v4',
    code: 'M8 9l-4 3 4 3m8-6l4 3-4 3m-3-8l-2 10',
    book: 'M12 5C9 3 5 3 2 5v15c3-2 7-2 10 0m0-15c3-2 7-2 10 0v15c-3-2-7-2-10 0V5z'
  };

  if (type === 'handshake') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s-8-4.8-8-11.1A4.9 4.9 0 0112 6.7a4.9 4.9 0 018 3.2C20 16.2 12 21 12 21z" />
      </svg>
    );
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[type]} /></svg>;
}

export default function ServiceCards() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-title"><span /><h2>How We Help</h2><span /></div>
        <div className="service-grid">
          {services.map(([icon, title, description, anchor]) => (
            <Link href={`/services#${anchor}`} className="service-card" key={title}>
              <Icon type={icon} /><h3>{title}</h3><p>{description}</p>
            </Link>
          ))}
        </div>
        <p className="services-supporting-copy">We combine clinical expertise, advanced research training, and more than a decade of experience supporting the development, implementation, management, and execution of health research projects.</p>
      </div>
    </section>
  );
}
