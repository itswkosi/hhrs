import Link from 'next/link';
import Image from 'next/image';

const services = [
  ['Research Concept and Feasibility', 'Developing and refining research concepts, assessing feasibility, and planning the path forward.', 'research-concept', '/images/research-tips.jpg', 'Pen writing research notes'],
  ['Study Development and Research Infrastructure', 'Building the foundation needed to launch and conduct high-quality research.', 'study-development', '/images/articles.jpg', 'Colleagues reviewing research documents'],
  ['Research Operations & Coordination', 'Providing ongoing operational support to keep research activities moving forward.', 'research-operations', '/images/digital-research.jpg', 'Research professionals working together at a laptop'],
  ['Analytics & Evidence Generation', 'Transforming data into evidence through rigorous analysis and interpretation.', 'analytics-evidence', '/images/hero-dashboard.jpg', 'Research data dashboard on a computer'],
  ['Knowledge Translation & Dissemination', 'Communicating findings to researchers, clinicians, healthcare organizations, participants, and community partners.', 'knowledge-translation', '/images/knowledge-translation-infographic.png', 'Infographic showing how research findings are communicated to support real-world impact'],
  ['Impact', 'Developing outputs that advance knowledge, inform practice, drive innovation, and improve healthcare delivery.', 'outcome-evaluation', '/images/articles.jpg', 'Team collaborating on research'],
];

export default function ServiceCards() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-title"><span /><h2>How We Help</h2><span /></div>
        <div className="service-grid">
          {services.map(([title, description, anchor, image, alt]) => (
            <Link href={`/services#${anchor}`} className="service-card" key={title}>
              <span className={`service-card-image${anchor === 'knowledge-translation' ? ' service-card-infographic' : ''}`}><Image src={image} alt={alt} fill sizes="(max-width: 760px) 50vw, 16vw" /></span><h3>{title}</h3><p>{description}</p>
            </Link>
          ))}
        </div>
        <p className="services-supporting-copy">We combine clinical expertise, advanced research training, and more than a decade of experience supporting the development, implementation, management, and execution of health research projects.</p>
      </div>
    </section>
  );
}
