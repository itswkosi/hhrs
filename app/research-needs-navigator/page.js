import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ResearchAssessment from './ResearchAssessment';
import './navigator.css';

export const metadata = {
  title: 'Research Needs Navigator | Hephzibah Health Research Solutions',
  description: 'Explore the research support that may be most suitable for your project with the HHRS Research Needs Navigator.',
};

export default function ResearchNeedsNavigatorPage() {
  return (
    <>
      <Navbar />
      <main>
        <ResearchAssessment />
      </main>
      <Footer />
    </>
  );
}