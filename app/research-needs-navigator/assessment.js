export const services = {
  concept: { title: 'Research Concept & Feasibility', anchor: 'research-concept', description: 'Refine your research question, explore study design and feasibility, and develop a practical research roadmap.' },
  study: { title: 'Study Development & Institutional Approvals', anchor: 'study-development', description: 'Develop study protocols, ethics submissions, consent forms, and other documents needed to prepare a study.' },
  infrastructure: { title: 'Research Infrastructure', anchor: 'research-infrastructure', description: 'Build the databases, data collection tools, workflows, and documentation needed to support research.' },
  operations: { title: 'Research Operations & Coordination', anchor: 'research-operations', description: 'Support study coordination, participant recruitment, data collection, and ongoing research operations.' },
  analytics: { title: 'Analytics & Evidence Generation', anchor: 'analytics-evidence', description: 'Analyze and interpret quantitative, qualitative, or mixed-methods data and communicate the findings.' },
  translation: { title: 'Knowledge Translation and Dissemination', anchor: 'knowledge-translation', description: 'Prepare research findings for publication, presentation, and use by the audiences who need them.' },
  evaluation: { title: 'Outcome Measurement & Evaluation', anchor: 'outcome-evaluation', description: 'Identify meaningful outcomes, develop measures, and evaluate programs, services, and initiatives.' },
  learning: { title: 'Learning Health Systems & Evaluation (Impact)', anchor: 'learning-health', description: 'Use data and evidence to support organizational learning and continuous improvement.' },
};

const option = (value, label, matches = []) => ({ value, label, matches });

export const steps = [
  { title: 'About You', questions: [
    { key: 'background', label: 'What best describes your professional or organizational background?', options: [option('clinician', 'Clinician or healthcare professional'), option('investigator', 'Researcher or investigator'), option('organization', 'Healthcare organization or program'), option('other', 'Another background')] },
    { key: 'reason', label: 'What is your primary reason for seeking research support?', options: [option('idea', 'Develop a research idea', ['concept']), option('study', 'Prepare or conduct a study', ['study', 'operations']), option('data', 'Analyze or communicate findings', ['analytics', 'translation']), option('improve', 'Evaluate a program or improve care', ['evaluation', 'learning']), option('capacity', 'Build research capacity or infrastructure', ['infrastructure'])] },
  ] },
  { title: 'Your Research Project', questions: [
    { key: 'stage', label: 'What stage is your project at?', options: [option('concept', 'Exploring an idea or question', ['concept']), option('planning', 'Developing a study or seeking approvals', ['study']), option('active', 'Conducting a study or collecting data', ['operations']), option('analysis', 'Ready to analyze data', ['analytics']), option('findings', 'Preparing or applying findings', ['translation']), option('improvement', 'Evaluating a program or ongoing improvement', ['evaluation', 'learning'])] },
    { key: 'objectives', label: 'What are your research objectives?', hint: 'Select all that apply.', multiple: true, options: [option('plan', 'Develop a feasible research plan', ['concept', 'study']), option('conduct', 'Conduct a high-quality study', ['study', 'operations']), option('evidence', 'Generate and understand evidence', ['analytics']), option('share', 'Share findings or put them into practice', ['translation']), option('measure', 'Measure outcomes or improve a service', ['evaluation', 'learning']), option('systems', 'Strengthen research systems and capacity', ['infrastructure'])] },
    { key: 'areas', label: 'Which areas require assistance?', hint: 'Select all that apply.', multiple: true, options: [option('concept', 'Research strategy, design, or feasibility', ['concept']), option('study', 'Protocols, ethics, or approvals', ['study']), option('infrastructure', 'Research infrastructure or digital tools', ['infrastructure']), option('operations', 'Recruitment, coordination, or data collection', ['operations']), option('analytics', 'Data analysis, visualization, or reporting', ['analytics']), option('translation', 'Publication or knowledge translation', ['translation']), option('evaluation', 'Outcome measurement or program evaluation', ['evaluation']), option('learning', 'Evidence-informed organizational improvement', ['learning'])] },
  ] },
  { title: 'Your Research Capacity', questions: [
    { key: 'support', label: 'Do you currently have research support?', options: [option('yes', 'Yes, I have some research support'), option('no', 'No, I do not have research support'), option('unsure', 'I am not sure')] },
    { key: 'supportType', label: 'What kind of support do you currently have?', hint: 'Select all that apply.', multiple: true, showWhen: (answers) => answers.support === 'yes', options: [option('clinical', 'Clinical or subject-matter expertise'), option('research', 'Research design or coordination'), option('data', 'Data or analytical support'), option('admin', 'Administrative or operational support')] },
    { key: 'challenges', label: 'What are your main challenges or constraints?', hint: 'Select all that apply.', multiple: true, options: [option('time', 'Limited time or staff capacity'), option('expertise', 'Need for specialized expertise'), option('funding', 'Limited resources or budget'), option('planning', 'Unclear priorities or next steps'), option('systems', 'Research tools or infrastructure'), option('other', 'Other or still exploring')] },
  ] },
  { title: 'Your Expectations', questions: [
    { key: 'timeline', label: 'When would you like support to begin?', options: [option('soon', 'As soon as possible'), option('months', 'Within the next few months'), option('later', 'Later or still exploring')] },
    { key: 'level', label: 'What level of support are you looking for?', options: [option('focused', 'Focused support for a specific task or stage'), option('multistage', 'Support across several project stages'), option('ongoing', 'Ongoing research assistance'), option('unsure', 'I am not sure yet')] },
  ] },
];

export function getVisibleQuestions(step, answers) {
  return step.questions.filter((question) => !question.showWhen || question.showWhen(answers));
}

export function getOptionLabel(key, value) {
  const question = steps.flatMap((step) => step.questions).find((item) => item.key === key);
  return question?.options.find((item) => item.value === value)?.label || value;
}

export function getRecommendations(answers) {
  const scores = Object.fromEntries(Object.keys(services).map((key) => [key, 0]));
  for (const [key, weight] of [['reason', 1], ['stage', 2], ['objectives', 1], ['areas', 4]]) {
    const question = steps.flatMap((step) => step.questions).find((item) => item.key === key);
    const selected = Array.isArray(answers[key]) ? answers[key] : [answers[key]];
    question.options.filter((item) => selected.includes(item.value)).forEach((item) => item.matches.forEach((match) => { scores[match] += weight; }));
  }
  const ranked = Object.keys(services).filter((key) => scores[key] > 0).sort((a, b) => scores[b] - scores[a]);
  const stage = getOptionLabel('stage', answers.stage);
  const needs = (answers.areas || []).map((value) => getOptionLabel('areas', value));
  const primaryKey = ranked[0] || 'concept';
  const matchingAnswers = ['areas', 'stage', 'reason', 'objectives'].flatMap((key) => {
    const question = steps.flatMap((step) => step.questions).find((item) => item.key === key);
    const selected = Array.isArray(answers[key]) ? answers[key] : [answers[key]];
    return question.options.filter((item) => selected.includes(item.value) && item.matches.includes(primaryKey)).map((item) => item.label.toLowerCase());
  });
  const level = answers.level === 'ongoing' ? 'Ongoing research assistance' : answers.level === 'multistage' ? 'Multistage support' : answers.level === 'focused' ? 'Focused project support' : needs.length > 1 ? 'Multistage support' : 'Focused project support';
  return {
    stage,
    needs,
    primary: services[primaryKey],
    additional: ranked.slice(1, 3).map((key) => services[key]),
    level,
    relevance: `This service matches your selection${matchingAnswers.length === 1 ? '' : 's'}: ${matchingAnswers.join('; ')}.`,
    nextSteps: [
      'Review the recommended services and identify your most immediate priority.',
      'Gather any existing project plans, study documents, or relevant data for discussion.',
      'Request a discovery call to discuss your goals, timeline, and the support that fits your project.',
    ],
  };
}