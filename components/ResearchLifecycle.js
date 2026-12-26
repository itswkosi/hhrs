const stages = [
  ['document', 'Research Concept & Feasibility'], ['document', 'Study Design'], ['gear', 'Study Development'], ['shield', 'Ethics & Infrastructure'],
  ['people', 'Recruitment and operations'], ['chart', 'Analysis'], ['megaphone', 'Knowledge Mobilization'], ['chart', 'Impact'], ['chart', 'Evaluation'], ['gear', 'Learning Health System'],
];

function Icon({ type }) {
  if (type === 'gear') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9.8 2h4.4l.5 2.1c.5.2 1 .4 1.4.7l1.9-1.1 3.1 3.1-1.1 1.9c.3.5.5.9.7 1.4l2.1.5v4.4l-2.1.5c-.2.5-.4 1-.7 1.4l1.1 1.9-3.1 3.1-1.9-1.1c-.5.3-.9.5-1.4.7l-.5 2.1H9.8l-.5-2.1c-.5-.2-1-.4-1.4-.7l-1.9 1.1-3.1-3.1L4 17c-.3-.5-.5-.9-.7-1.4l-2.1-.5V10.7l2.1-.5c.2-.5.4-1 .7-1.4L2.9 6.9L6 3.8l1.9 1.1c.5-.3.9-.5 1.4-.7L9.8 2z" />
        <circle cx="12" cy="12.9" r="3.7" />
      </svg>
    );
  }

  if (type === 'people') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="7.5" r="3" />
        <path d="M3.5 20v-2.2A5.5 5.5 0 019 12.3a5.5 5.5 0 015.5 5.5V20" />
        <circle cx="16.5" cy="9" r="2.5" />
        <path d="M15 13.2a5.2 5.2 0 015.5 5.2V20" />
      </svg>
    );
  }

  if (type === 'megaphone') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.5 10.2l12-4.7v13l-12-4.7v-3.6zM15.5 9.2c2.2 0 4 1.7 4 3.7s-1.8 3.7-4 3.7M6 14.3l1.8 6h3.4l-1.7-5.2" />
        <path d="M21 10.5v5" />
      </svg>
    );
  }

  const paths = {
    document: 'M6 2h8l4 4v16H6V2zm8 1v5h5M9 12h6M9 16h6',
    shield: 'M12 2l7 3v6c0 5-3 8-7 11-4-3-7-6-7-11V5l7-3zm-3 9l2 2 4-5',
    chart: 'M4 20V10h4v10H4zm6 0V6h4v14h-4zm6 0V2h4v18h-4z'
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[type]} /></svg>;
}

export default function ResearchLifecycle() {
  return (
    <section className="lifecycle-section">
      <div className="container">
        <h2>From Concept to Impact</h2>
        <div className="lifecycle" role="list" aria-label="Research lifecycle">
          <div className="lifecycle-center" aria-hidden="true"><span>Research</span><strong>From concept<br />to impact</strong><span>and beyond</span></div>
          {stages.map(([icon, label], i) => (
            <div className={`lifecycle-item lifecycle-item-${i + 1}`} role="listitem" key={label}>
              <div className="lifecycle-node"><Icon type={icon} /></div>
              <strong>{label}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
