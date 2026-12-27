import { getOptionLabel } from './assessment';

export async function downloadSummary(answers, result) {
  const [{ jsPDF }, logo] = await Promise.all([
    import('jspdf'),
    new Promise((resolve, reject) => {
      const image = new window.Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('The HHRS logo could not be loaded.'));
      image.src = '/logo/hhrslogo.jpeg';
    }),
  ]);
  const pdf = new jsPDF();
  const width = pdf.internal.pageSize.getWidth();
  const height = pdf.internal.pageSize.getHeight();
  const margin = 19;
  let y = 16;

  pdf.addImage(logo, 'JPEG', margin, y, 39, 39 * 341 / 624);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.setTextColor(101, 13, 43);
  pdf.text('RESEARCH  |  EVIDENCE  |  IMPACT', width - margin, y + 8, { align: 'right' });
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(20, 43, 73);
  pdf.setFontSize(9);
  pdf.text('Your Embedded Research Office', width - margin, y + 15, { align: 'right' });
  y = 49;
  pdf.setDrawColor(181, 138, 53);
  pdf.line(margin, y, width - margin, y);
  y += 12;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(19);
  pdf.text('HHRS Research Needs Summary', margin, y);
  y += 10;

  function section(title, text) {
    const lines = pdf.splitTextToSize(text, width - 2 * margin);
    const required = 12 + lines.length * 5;
    if (y + required > height - 23) { pdf.addPage(); y = 22; }
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    pdf.setTextColor(101, 13, 43);
    pdf.text(title, margin, y);
    y += 6;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    pdf.setTextColor(20, 43, 73);
    pdf.text(lines, margin, y);
    y += lines.length * 5 + 6;
  }

  section('1. Research needs overview', `${getOptionLabel('background', answers.background)}.\nPrimary reason: ${getOptionLabel('reason', answers.reason)}.\nObjectives: ${answers.objectives.map((item) => getOptionLabel('objectives', item)).join('; ')}.`);
  section('2. Current project stage', result.stage);
  section('3. Identified support requirements', `${result.needs.join('; ')}. Main challenges: ${answers.challenges.map((item) => getOptionLabel('challenges', item)).join('; ')}.`);
  section('4. Primary recommended service', `${result.primary.title}. ${result.primary.description} ${result.relevance}`);
  section('5. Complementary services', result.additional.length ? result.additional.map((item) => `${item.title}: ${item.description}`).join('\n') : 'No additional service was identified from the selected answers.');
  section('6. Suggested engagement approach', `${result.level}. Preferred timeline: ${getOptionLabel('timeline', answers.timeline)}.`);
  section('7. Recommended next steps', result.nextSteps.map((step, index) => `${index + 1}. ${step}`).join('\n'));
  section('8. Discovery consultation information', 'Request a discovery call by emailing concierge@hephzibahhrs.ca. A copy of this summary is submitted to HHRS when you download it. These recommendations are preliminary and can be discussed with HHRS.');
  for (let page = 1; page <= pdf.getNumberOfPages(); page += 1) {
    pdf.setPage(page);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(20, 43, 73);
    pdf.text('Hephzibah Health Research Solutions  |  concierge@hephzibahhrs.ca', margin, height - 10);
    pdf.text(`${page} / ${pdf.getNumberOfPages()}`, width - margin, height - 10, { align: 'right' });
  }
  const blob = pdf.output('blob');
  pdf.save('HHRS-Research-Needs-Summary.pdf');
  return blob;
}