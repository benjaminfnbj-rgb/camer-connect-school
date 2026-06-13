import './globals.css';
import Link from 'next/link';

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
        <header className="header">
          <div className="container header-inner">
            <Link href="/" className="logo">
              <span className="logo-mark">C</span>
              Camer Connect School
            </Link>
            <nav className="nav">
              <Link href="/etablissements">Établissements</Link>
              <Link href="/concours" className="keep">Concours</Link>
              <Link href="/connexion">Connexion</Link>
              <Link href="/inscription" className="cta">Inscrire mon école</Link>
            </nav>
          </div>
        </header>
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
