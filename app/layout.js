import './globals.css';
import Link from 'next/link';
import Header from '../components/Header';

export const metadata = {
  title: 'Camer Connect School — Annuaire des établissements scolaires du Cameroun',
  description:
    "Trouvez universités, lycées, écoles primaires, crèches et centres de formation au Cameroun. Concours d'entrée aux grandes écoles et fonction publique.",
  manifest: '/manifest.json',
};

export const viewport = {
  themeColor: '#0b6b45',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Header />
        <main>{children}</main>
        <footer className="footer">
          <div className="container footer-inner">
            <div>
              <b>Camer Connect School</b>
              <br />
              L&apos;éducation camerounaise, connectée.
            </div>
            <div>
              <Link href="/etablissements">Annuaire</Link> ·{' '}
              <Link href="/concours">Concours</Link> ·{' '}
              <Link href="/inscription">Inscrire mon établissement</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
