const services = [
  {
    id: 'research-concept', number: '01', title: 'Research Concept & Feasibility',
    intro: 'Every successful study begins with a well-defined research question and a realistic plan for implementation.\n\nWe work with clients to refine research concepts, assess feasibility, identify appropriate study designs, and develop roadmaps for future research activities.',
    services: ['Research question refinement', 'Study design consultation', 'Feasibility assessment', 'Research roadmap development'],
    deliverables: ['Research concept brief', 'Feasibility report', 'Preliminary study roadmap'], visual: 'concept'
  },
  {
    id: 'study-development', number: '02', title: 'Study Development & institutional approvals',
    intro: 'For clients preparing to launch a research project.\n\nStrong research requires more than a good idea. It requires the systems, documentation, and infrastructure needed to support successful implementation.\n\nWe help clients develop the operational foundation required to launch and conduct research efficiently and effectively.',
    services: ['Protocol development', 'Institutional and Ethics applications', 'Informed Consent form(s)', 'Recruitment materials', 'Participant information sheets', 'Case Report Forms'],
    goal: 'Move your study from concept to ethics-ready.', deliverables: ['Ethics submission package (including study protocol, CRFs, ICFs, participant-facing documents)'], visual: 'protocol'
  },
  {
    id: 'research-infrastructure', number: '03', title: 'Research Infrastructure',
    intro: 'For clients requiring research execution and operational tools.\n\nStrong research requires more than a good idea. It requires the systems, documentation, and infrastructure needed to support successful implementation.\n\nWe help clients develop the operational foundation required to launch and conduct research efficiently and effectively.',
    services: ['Database development', 'Case report forms', 'Age-specific data collection forms and strategies', 'Standard Operating Procedures', 'Participant recruitment workflows', 'Data Dictionaries', 'Data management plan'],
    goal: 'Build the infrastructure needed to conduct high-quality research efficiently.', deliverables: ['Data management database', 'SOPs & Workflows'], visual: 'database'
  },
  {
    id: 'research-operations', number: '04', title: 'Research Operations & Coordination',
    intro: 'For clients who need hands-on support running research projects following institutional approvals.\n\nResearch activity often fluctuates throughout the life of a project. We provide flexible operational support that allows clients to access research capacity when it is needed most.',
    services: ['Screening and enrollment', 'Participant recruitment', 'Data collection and entry', 'Research coordination', 'Ethics renewals & reporting', 'Study monitoring', 'Interest-holder communication'],
    goal: 'Provide research capacity without hiring a full-time research coordinator.', visual: 'operations'
  },
  {
    id: 'analytics-evidence', number: '05', title: 'Analytics & Evidence Generation',
    intro: 'For clients who have collected data and need support turning it into meaningful evidence.\n\nData only creates value when it is appropriately analyzed, interpreted, and presented.\n\nWe support clients in generating reliable evidence that can inform decision-making and improve healthcare delivery',
    services: ['Quantitative analysis', 'Qualitative analysis', 'Mixed-methods analysis', 'Outcomes evaluation', 'Data interpretation', 'Manuscript development', 'Technical Reporting'],
    goal: 'Transform data into evidence and impact.', deliverables: ['Statistical analysis reports', 'Qualitative findings reports', 'Mixed-methods integration reports', 'Evidence summaries'], visual: 'analytics'
  },
  {
    id: 'knowledge-translation', number: '06', title: 'Knowledge Translation and Dissemination',
    intro: 'Producing evidence is only part of the research process. Findings must be communicated effectively to ensure they reach the audiences who can use them.\n\nWe help clients translate research findings into formats that support learning, decision-making, and action',
    services: ['Manuscript writing', 'Journal submission support', 'Conference abstracts', 'Plain language research summaries', 'Infographics', 'Research briefs/posters', 'Research-to-practice guides', 'FAQs', 'Executive dashboards', 'Short videos/animated summaries'], visual: 'reports'
  },
  {
    id: 'outcome-evaluation', number: '07', title: 'Outcome Measurement & Evaluation', subheading: 'Measuring What Matters',
    intro: 'Healthcare organizations, clinics, and individuals are increasingly expected to demonstrate impact, monitor performance, and make evidence-informed decisions. We help organizations, clinics, and individuals identify meaningful outcomes, select appropriate measures, develop data collection systems, and evaluate the effectiveness of programs, services, and initiatives.',
    services: ['Outcome framework development', 'Outcome measure selection', 'KPI development', 'Data collection planning', 'Performance monitoring', 'Program evaluation', 'Reporting dashboards', 'Evaluation reporting'],
    goal: 'To help organizations better understand their impact, demonstrate outcomes, and make informed decisions that strengthen programs, services, and healthcare delivery.', visual: 'outcomes'
  },
  {
    id: 'learning-health', number: '08', title: 'Learning Health Systems & Evaluation (Impact)', subheading: 'Using Data and Evidence to Drive Continuous Improvement',
    lead: 'For organizations, clinics, and individuals seeking to use clinical data and evidence to drive continuous improvement.',
    intro: 'Healthcare organizations, clinics, and individuals increasingly collect data that can support learning, evaluation, and improvement. We help organizations, clinics, and individuals use their data strategically to generate actionable insights and strengthen routine decision-making.',
    services: ['Data-to-Impact Assessments', 'Outcome measurement and performance monitoring framworks', 'Program Evaluation support', 'KPI development support', 'Research readiness assessments', 'Learning health system development'],
    goal: 'Build organizational capacity for evidence-informed improvement.', visual: 'learning'
  },
];

function Visual({ type, title }) {
  const labels = { concept: ['QUESTION', 'DESIGN', 'ROADMAP'], protocol: ['PROTOCOL', 'APPROVAL', 'CONSENT'], database: ['DATA', 'SYSTEM', 'WORKFLOW'], operations: ['SCREEN', 'COLLECT', 'REPORT'], analytics: ['ANALYZE', 'INTERPRET', 'IMPACT'], reports: ['FINDINGS', 'SUMMARY', 'ACTION'], outcomes: ['MEASURE', 'MONITOR', 'REPORT'], learning: ['LEARN', 'ADAPT', 'IMPROVE'] };
  return (
    <div className={`detail-visual visual-${type}`} role="img" aria-label={`Visual representation of ${title}`}>
      <div className="visual-grid" aria-hidden="true"><span /><span /><span /><span /></div>
      <div className="visual-document"><div className="document-top"><b>HHRS</b><span>Research Support</span></div><div className="document-chart"><i /><i /><i /><i /><i /></div><div className="document-lines"><span /><span /><span /></div></div>
      <div className="visual-labels" aria-hidden="true">{labels[type].map(label => <span key={label}>{label}</span>)}</div>
    </div>
  );
}

export default function ServiceDetail() {
  return (
    <div className="service-details">
      {services.map((service, index) => (
        <section className={`detail-section ${index % 2 ? 'detail-reverse' : ''}`} id={service.id} key={service.id}>
          <div className="container detail-layout">
            <article className="detail-copy">
              <div className="detail-number"><span>{service.number}</span><i /></div>
              <h2>{service.title}</h2>
              {service.lead && <div className="detail-intro"><p>{service.lead}</p></div>}
              {service.subheading && <p className="detail-subheading">{service.subheading}</p>}
              <div className="detail-intro">{service.intro.split('\n\n').map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>
              {service.id !== 'knowledge-translation' && <h3>{service.id === 'outcome-evaluation' ? 'Services' : 'Services:'}</h3>}
              <ul className="detail-services">
                {service.services.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
              </ul>
              {service.goal && <aside className="goal-callout"><span>The goal:</span><p>{service.goal}</p></aside>}
              {service.deliverables && <div className="deliverables"><h3>Typical Deliverables:</h3><ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul></div>}
            </article>
            <Visual type={service.visual} title={service.title} />
          </div>
        </section>
      ))}
    </div>
  );
}
