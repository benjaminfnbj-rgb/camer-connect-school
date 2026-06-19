import './globals.css';
import Header from '../components/Header';
import Link from 'next/link';

export const metadata = {
  title: 'Camer Connect School — Éducation camerounaise connectée',
  description: "L'annuaire numérique de l'éducation camerounaise : établissements, librairies, bibliothèques, concours.",
  manifest: '/manifest.json',
};
export const viewport = { themeColor: '#1e40af', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Header />
        <main>{children}</main>
        <footer className="footer">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-brand">
                <div className="footer-logo">
                  <span className="logo-mark" style={{ width: 34, height: 34, fontSize: 16, borderRadius: 8 }}>C</span>
                  <b>Camer Connect <span>School</span></b>
                </div>
                <p>La plateforme numérique de référence pour l&apos;éducation camerounaise. Connectez-vous, apprenez, réussissez.</p>
              </div>
              <div className="footer-col">
                <h4>Explorer</h4>
                <Link href="/etablissements">Établissements</Link>
                <Link href="/librairies">Librairies</Link>
                <Link href="/bibliotheques">Bibliothèques</Link>
                <Link href="/concours">Concours</Link>
              </div>
              <div className="footer-col">
                <h4>Communauté</h4>
                <Link href="/espace-etudiant">Espace Étudiant</Link>
                <Link href="/discussions/pensee-intellectuelle">Pensée Intellectuelle</Link>
                <Link href="/discussions/materiel-scolaire">Matériel Scolaire</Link>
              </div>
              <div className="footer-col">
                <h4>Rejoindre</h4>
                <Link href="/inscription">Inscrire mon école</Link>
                <Link href="/inscription">Inscrire ma librairie</Link>
                <Link href="/connexion">Connexion</Link>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© 2026 Camer Connect School — Tous droits réservés</span>
              <span>contact@comconnectservice.com</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
