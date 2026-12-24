import './globals.css';

export const metadata = {
  title: 'Hephzibah Health Research Solutions',
  description: 'End-to-end research support from concept to impact.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
