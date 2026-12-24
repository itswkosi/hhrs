import './research-office.css';

export function ResearchOffice() {
  return (
    <section className="research-office">
      <div className="container research-office-grid">
        <div><p className="eyebrow">Research • Evidence • Impact</p><h2>Your Outsourced Research Office</h2></div>
        <div className="research-office-copy">
          <p>Many clinicians, clinics, healthcare organizations, and individuals recognize the value of research and have important questions they want answered. However, without dedicated research infrastructure and operational support, promising research projects often remain ideas rather than completed studies.</p>
          <p>This is where HHRS supports you.</p>
          <p>Our flexible engagement model allows clients to access research expertise and operational support as needs evolve throughout a project&apos;s lifecycle.</p>
          <p>Research activity is rarely constant. There are periods of intensive work during study development, ethics submissions, participant recruitment, and data analysis, interspersed by periods requiring little or no research support.</p>
          <p>Rather than investing in a dedicated research team year-round, our clients can access the support they need when they need it, helping projects maintain momentum while allowing resources to be used strategically and efficiently.</p>
        </div>
      </div>
    </section>
  );
}

const engagementModels = [
  ['Project-Based Support', 'Ideal for specific activities such as protocol development, ethics submissions, research operations, analytics support, or evidence dissemination.'],
  ['Retainer-Based Support', 'Ideal for organizations requiring ongoing research coordination, study management, evaluation activities, or Learning Health System support.'],
  ['End-to-End Research Support', 'Ideal for organizations seeking support across the full research lifecycle, from concept development through knowledge translation and impact.'],
];

export function FlexibleEngagement() {
  return (
    <section className="engagement-section">
      <div className="container">
        <h2>Flexible Engagement Models</h2>
        <p>Every organization has unique needs.</p>
        <p>Services can be provided through:</p>
        <div className="engagement-grid">{engagementModels.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div>
    </section>
  );
}