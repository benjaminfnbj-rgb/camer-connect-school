'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/etablissements', label: 'Établissements' },
  { href: '/librairies', label: 'Librairies' },
  { href: '/bibliotheques', label: 'Bibliothèques' },
  { href: '/espace-etudiant', label: 'Espace Étudiant' },
  { href: '/concours', label: 'Concours' },
  { href: '/connexion', label: 'Connexion' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          <span className="logo-mark">C</span>
          <span className="logo-text">Camer Connect School</span>
        </Link>

        <nav className="nav desktop-nav">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
          <Link href="/inscription" className="cta">Inscrire mon école</Link>
        </nav>

        <button
          className="burger"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className={`burger-line ${open ? 'x1' : ''}`} />
          <span className={`burger-line ${open ? 'x2' : ''}`} />
          <span className={`burger-line ${open ? 'x3' : ''}`} />
        </button>
      </div>

      <div className={`drawer-backdrop ${open ? 'show' : ''}`} onClick={() => setOpen(false)} />
      <nav className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="drawer-head">
          <span className="logo-mark">C</span>
          <b>Camer Connect School</b>
        </div>
        <Link href="/" className="drawer-link">Accueil</Link>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="drawer-link">{l.label}</Link>
        ))}
        <Link href="/inscription" className="drawer-cta">Inscrire mon école</Link>
        <p className="drawer-note">L&apos;éducation camerounaise, connectée.</p>
      </nav>
    </header>
  );
}
