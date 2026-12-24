import Navbar from '../../components/Navbar';
import Footer, { ContactSection } from '../../components/Footer';

export const metadata = {
  title: 'Contact | Hephzibah Health Research Solutions',
  description: 'Get in touch with Hephzibah Health Research Solutions about your research support needs.',
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main><ContactSection /></main>
      <Footer showContact={false} />
    </>
  );
}
