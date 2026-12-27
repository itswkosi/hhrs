'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { getOptionLabel, getRecommendations, getVisibleQuestions, steps } from './assessment';
import { downloadSummary } from './pdf';
import { DISCOVERY_CALL_HREF } from '../../lib/links';

const stepNames = [...steps.map((step) => step.title), 'Your Recommendations'];

function Question({ question, value, onChange }) {
  return (
    <fieldset className="assessment-question">
      <legend>{question.label}</legend>
      {question.hint && <p className="assessment-hint" id={`${question.key}-hint`}>{question.hint}</p>}
      <div className="assessment-options" aria-describedby={question.hint ? `${question.key}-hint` : undefined}>
        {question.options.map((option) => {
          const checked = question.multiple ? (value || []).includes(option.value) : value === option.value;
          return (
            <label className={`assessment-option ${checked ? 'is-selected' : ''}`} key={option.value}>
              <input type={question.multiple ? 'checkbox' : 'radio'} name={question.key} value={option.value} checked={checked} onChange={() => onChange(question, option.value)} />
              <span>{option.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function Results({ answers, onBack }) {
  const [downloadError, setDownloadError] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState('');
  const [downloading, setDownloading] = useState(false);
  const result = getRecommendations(answers);
  const shareBody = [
    'Hello HHRS,',
    '',
    'I would like to discuss these preliminary Research Needs Navigator results:',
    `Current research stage: ${result.stage}`,
    `Areas requiring assistance: ${result.needs.join('; ')}`,
    `Primary recommended service: ${result.primary.title}`,
    `Additional services: ${result.additional.map((item) => item.title).join('; ') || 'None identified'}`,
    `Suggested engagement approach: ${result.level}`,
    `Preferred timeline: ${getOptionLabel('timeline', answers.timeline)}`,
  ].join('\n');
  const shareHref = `mailto:concierge@hephzibahhrs.ca?subject=${encodeURIComponent('My Research Needs Navigator results')}&body=${encodeURIComponent(shareBody)}`;

  async function handleDownload() {
    setDownloadError('');
    setDeliveryStatus('');
    setDownloading(true);
    let pdf;
    try {
      pdf = await downloadSummary(answers, result);
    } catch {
      setDownloadError('The summary could not be downloaded. Please try again.');
      setDownloading(false);
      return;
    }
    try {
      const response = await fetch('/api/research-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/pdf' },
        body: pdf,
      });
      if (!response.ok) throw new Error('Email submission failed');
      setDeliveryStatus('Your summary was downloaded and submitted to HHRS for email delivery.');
    } catch {
      setDownloadError('Your summary was downloaded, but the copy could not be sent to HHRS. Please try again or email your downloaded PDF to concierge@hephzibahhrs.ca.');
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="assessment-results">
      <p className="eyebrow">Your Recommendations</p>
      <h2 id="assessment-heading" tabIndex={-1}>Your Research Support Recommendations</h2>
      <p>Based on your responses, we&apos;ve identified HHRS services that may be particularly relevant to your project.</p>
      <p>These preliminary recommendations can help you explore your options and prepare for a more focused conversation.</p>

      <div className="result-stage"><h3>Your Current Research Stage</h3><p>{result.stage}.</p></div>
      <article className="result-primary">
        <p className="eyebrow">Primary Recommended Service</p>
        <h3>{result.primary.title}</h3>
        <p>{result.primary.description}</p>
        <p>{result.relevance}</p>
        <Link href={`/services#${result.primary.anchor}`} className="assessment-text-link">Explore this service <span aria-hidden="true">→</span></Link>
      </article>
      {result.additional.length > 0 && <section className="result-section"><h3>Additional Services to Consider</h3><div className="result-additional">{result.additional.map((service) => <article key={service.anchor}><h4>{service.title}</h4><p>{service.description}</p><Link href={`/services#${service.anchor}`} className="assessment-text-link">Explore this service <span aria-hidden="true">→</span></Link></article>)}</div></section>}
      <section className="result-section"><h3>Recommended Engagement Approach</h3><p><strong>{result.level}</strong></p><p>Your preference and selected areas of support can be discussed and refined with HHRS.</p></section>
      <section className="result-section"><h3>Suggested Next Steps</h3><ol>{result.nextSteps.map((step) => <li key={step}>{step}</li>)}</ol></section>
      <p className="assessment-privacy">Downloading your summary will also automatically email a copy of your results to concierge@hephzibahhrs.ca. Do not download if you do not wish to share your results with HHRS.</p>
      <div className="results-actions">
        <button type="button" className="button button-burgundy" onClick={handleDownload} disabled={downloading}>{downloading ? 'Preparing and Sending Your Summary…' : 'Download My Research Needs Summary'}</button>
        <Link href={DISCOVERY_CALL_HREF} className="button button-outline">Schedule a Discovery Call</Link>
      </div>
      {downloadError && <p className="assessment-error" role="alert">{downloadError}</p>}
      {deliveryStatus && <p className="assessment-privacy" role="status">{deliveryStatus}</p>}
      <p className="assessment-privacy">No personal contact information is required. HHRS cannot respond to your summary unless you contact us separately.</p>
      <a href={shareHref} className="assessment-text-link">Share My Results With HHRS <span aria-hidden="true">→</span></a>
      <p className="assessment-hint">Opens an email draft containing your selected stage, support areas, recommendations, and timeline. Review it before sending.</p>
      <button type="button" className="assessment-back-link" onClick={onBack}>← Previous</button>
      <section className="discovery-panel">
        <p className="eyebrow">Start a conversation</p>
        <h3>Ready to Take the Next Step?</h3>
        <p>Your research needs are unique. Let&apos;s discuss how HHRS can provide the expertise and support needed to move your project forward.</p>
        <p>During your discovery consultation, we&apos;ll explore your priorities, clarify your requirements, and identify a practical approach tailored to your goals.</p>
        <Link href={DISCOVERY_CALL_HREF} className="button button-burgundy">Book a Discovery Call <span aria-hidden="true">→</span></Link>
        <p className="assessment-hint">If you downloaded your summary, mention it when you contact us so we can use it to help guide our discussion.</p>
      </section>
    </div>
  );
}

export default function ResearchAssessment() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');
  const firstRender = useRef(true);
  const contentRef = useRef(null);
  const results = step === steps.length;

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    contentRef.current?.querySelector('#assessment-heading')?.focus();
  }, [step]);

  function updateAnswer(question, value) {
    setAnswers((current) => {
      const previous = current[question.key] || [];
      const next = question.multiple ? (previous.includes(value) ? previous.filter((item) => item !== value) : [...previous, value]) : value;
      const updated = { ...current, [question.key]: next };
      if (question.key === 'support' && value !== 'yes') delete updated.supportType;
      return updated;
    });
    setError('');
  }

  function nextStep(event) {
    event.preventDefault();
    const incomplete = getVisibleQuestions(steps[step], answers).some((question) => {
      const value = answers[question.key];
      return !value || (Array.isArray(value) && value.length === 0);
    });
    if (incomplete) { setError('Please answer each question before continuing.'); return; }
    setError('');
    setStep((current) => current + 1);
  }

  function previousStep() { setError(''); setStep((current) => Math.max(0, current - 1)); }

  return (
    <div className="navigator-page">
      <div className="container navigator-container">
        <header className="navigator-header">
          <p className="eyebrow">HHRS Research Needs Navigator</p>
          <h1>Let&apos;s Explore Your Research Needs</h1>
          <p>Whether you&apos;re developing a research idea, preparing a study, managing an ongoing project, or looking to translate findings into practice, we&apos;re here to help you identify the right support.</p>
          <p>Complete this short assessment to explore which HHRS services may be most suitable for your needs.</p>
          <p className="navigator-header-note">Approximately 3–5 minutes · No account or contact information required</p>
        </header>
        <div className="assessment-layout">
          <nav className="assessment-progress" aria-label="Assessment progress">
            <p>Step {step + 1} of {stepNames.length}</p>
            <div className="assessment-progress-bar" role="progressbar" aria-label="Assessment progress" aria-valuemin={1} aria-valuemax={5} aria-valuenow={step + 1}><span style={{ width: `${(step + 1) * 20}%` }} /></div>
            <ol>{stepNames.map((name, index) => <li key={name} className={index === step ? 'current' : index < step ? 'complete' : ''} aria-current={index === step ? 'step' : undefined}><span>{index < step ? '✓' : index + 1}</span>{name}</li>)}</ol>
          </nav>
          <div className="assessment-card" ref={contentRef}>
            {results ? <Results answers={answers} onBack={previousStep} /> : (
              <form onSubmit={nextStep} noValidate>
                <p className="eyebrow">Step {step + 1} of 5</p>
                <h2 id="assessment-heading" tabIndex={-1}>{steps[step].title}</h2>
                <p className="assessment-instruction">Please answer each question to continue.</p>
                {getVisibleQuestions(steps[step], answers).map((question) => <Question key={question.key} question={question} value={answers[question.key]} onChange={updateAnswer} />)}
                {error && <p className="assessment-error" role="alert">{error}</p>}
                <div className="assessment-actions">
                  {step > 0 && <button type="button" className="button button-outline" onClick={previousStep}>Previous</button>}
                  <button type="submit" className="button button-burgundy">{step === steps.length - 1 ? 'View My Recommendations' : 'Next'} <span aria-hidden="true">→</span></button>
                </div>
              </form>
            )}
          </div>
        </div>
        <p className="navigator-privacy">Your answers stay in this browser until you download your summary or choose to share them. Downloading automatically emails a copy of the summary to HHRS. Leaving or refreshing this page clears your assessment.</p>
      </div>
    </div>
  );
}