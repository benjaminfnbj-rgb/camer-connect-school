'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/etablissements', label: 'Établissements', icon: '🏫' },
  { href: '/librairies', label: 'Librairies', icon: '📚' },
  { href: '/bibliotheques', label: 'Bibliothèques', icon: '📖' },
  { href: '/concours', label: 'Concours', icon: '🎯' },
  { href: '/espace-etudiant', label: 'Espace Étudiant', icon: '👨‍🎓' },
  { href: '/connexion', label: 'Connexion', icon: '🔐' },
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
          <span className="logo-text">Camer Connect <span>School</span></span>
        </Link>
        <nav className="nav desktop-nav">
          {LINKS.slice(0, 5).map(l => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
          <Link href="/inscription" className="cta">Inscrire mon école</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className={`burger-line ${open ? 'x1' : ''}`} />
          <span className={`burger-line ${open ? 'x2' : ''}`} />
          <span className={`burger-line ${open ? 'x3' : ''}`} />
        </button>
      </div>
      <div className={`drawer-backdrop ${open ? 'show' : ''}`} onClick={() => setOpen(false)} />
      <nav className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="drawer-head">
          <span className="logo-mark" style={{ width: 34, height: 34, fontSize: 16 }}>C</span>
          <b>Camer Connect <span>School</span></b>
        </div>
        <div className="drawer-links">
          {LINKS.map(l => (
            <Link key={l.href} href={l.href} className="drawer-link">
              <span className="icon">{l.icon}</span> {l.label}
            </Link>
          ))}
        </div>
        <div className="drawer-footer">
          <Link href="/inscription" className="drawer-cta">Inscrire mon établissement</Link>
        </div>
      </nav>
    </header>
  );
}
