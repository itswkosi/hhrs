import Link from 'next/link';
import Image from 'next/image';

const cards = [
  ['Latest Articles', 'Explore our latest research insights and news.', '/images/articles.jpg', '/insights'],
  ['Research Tips', 'Practical advice for your research journey.', '/images/research-tips.jpg', '/insights'],
  ['Guides', 'Download helpful guides and resources.', '/images/guides.jpg', '/insights'],
];

export default function InsightsResources() {
  return (
    <section className="insights-section" id="insights">
      <div className="container">
        <div className="section-title"><span /><h2>Insights and Resources</h2><span /></div>
        <div className="insight-grid">
          {cards.map(([title, description, image, href]) => (
            <article className="insight-card" key={title}>
              <div className="insight-image"><Image src={image} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" /></div>
              <div className="insight-body"><h3>{title}</h3><p>{description}</p><Link href={href}>Read More →</Link></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
