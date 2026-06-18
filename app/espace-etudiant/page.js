'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

export default function EspaceEtudiant() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ institutions: 0, librairies: 0, bibliotheques: 0 });

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      // Charger les stats
      const [inst, libs, bibs] = await Promise.all([
        supabase.from('institutions').select('id', { count: 'exact', head: true }),
        supabase.from('librairies').select('id', { count: 'exact', head: true }),
        supabase.from('bibliotheques').select('id', { count: 'exact', head: true }),
      ]);

      setStats({
        institutions: inst.count || 0,
        librairies: libs.count || 0,
        bibliotheques: bibs.count || 0,
      });
      setLoading(false);
    })();
  }, []);

  async function handleSignup() {
    router.push('/inscription');
  }

  async function handleLogin() {
    router.push('/connexion');
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
  }

  if (loading) return <div className="auth-wrap"><p>Chargement…</p></div>;

  return (
    <div className="section container" style={{ maxWidth: 920 }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8 }}>
          👨‍🎓 Espace Étudiant
        </h1>
        <p style={{ fontSize: 15, color: 'var(--gris)' }}>
          Accédez à tous les établissements, librairies et bibliothèques du Cameroun,
          et discutez avec d&apos;autres étudiants et professionnels de l&apos;éducation.
        </p>
      </div>

      {user ? (
        <div>
          <p style={{ marginBottom: 24, fontSize: 15 }}>
            Bienvenue, <b>{user.email}</b> !{' '}
            <button onClick={handleLogout} style={{ color: 'var(--laterite)', fontWeight: 700, background: 'none', border: 0, cursor: 'pointer', textDecoration: 'underline' }}>
              Déconnexion
            </button>
          </p>
        </div>
      ) : (
        <div className="panel" style={{ marginBottom: 28, padding: 24, background: 'var(--vert-clair)' }}>
          <p style={{ marginBottom: 12 }}>
            <b>Vous êtes étudiant(e) ?</b> Connectez-vous pour accéder à l&apos;espace complet et discuter avec d&apos;autres étudiants.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={handleLogin} className="btn-full" style={{ flex: 1, background: 'var(--vert)', marginTop: 0, padding: '12px' }}>
              Se connecter
            </button>
            <button onClick={handleSignup} className="btn-full" style={{ flex: 1, background: 'var(--jaune)', color: 'var(--vert-fonce)', marginTop: 0, padding: '12px' }}>
              Créer un compte
            </button>
          </div>
        </div>
      )}

      <div className="grid" style={{ marginBottom: 32 }}>
        <Link href="/etablissements" style={{ textDecoration: 'none' }} className="card">
          <div style={{ fontSize: 28, marginBottom: 12 }}>🏫</div>
          <h3>{stats.institutions}</h3>
          <p style={{ fontSize: 14, color: 'var(--gris)', margin: 0 }}>Établissements scolaires</p>
          <p style={{ fontSize: 13, color: 'var(--vert)', fontWeight: 700, marginTop: 8 }}>Consulter →</p>
        </Link>

        <Link href="/librairies" style={{ textDecoration: 'none' }} className="card">
          <div style={{ fontSize: 28, marginBottom: 12 }}>📚</div>
          <h3>{stats.librairies}</h3>
          <p style={{ fontSize: 14, color: 'var(--gris)', margin: 0 }}>Librairies & Fournitures</p>
          <p style={{ fontSize: 13, color: 'var(--vert)', fontWeight: 700, marginTop: 8 }}>Consulter →</p>
        </Link>

        <Link href="/bibliotheques" style={{ textDecoration: 'none' }} className="card">
          <div style={{ fontSize: 28, marginBottom: 12 }}>📖</div>
          <h3>{stats.bibliotheques}</h3>
          <p style={{ fontSize: 14, color: 'var(--gris)', margin: 0 }}>Bibliothèques</p>
          <p style={{ fontSize: 13, color: 'var(--vert)', fontWeight: 700, marginTop: 8 }}>Consulter →</p>
        </Link>

        <Link href="/concours" style={{ textDecoration: 'none' }} className="card">
          <div style={{ fontSize: 28, marginBottom: 12 }}>🎯</div>
          <h3>Concours</h3>
          <p style={{ fontSize: 14, color: 'var(--gris)', margin: 0 }}>Préparez vos intégrations</p>
          <p style={{ fontSize: 13, color: 'var(--vert)', fontWeight: 700, marginTop: 8 }}>Consulter →</p>
        </Link>
      </div>

      <div className="panel" style={{ marginBottom: 28 }}>
        <h2>💬 Espaces de Discussion</h2>
        <p style={{ color: 'var(--gris)', marginBottom: 16 }}>
          Rejoignez nos communautés publiques pour discuter avec d&apos;autres étudiants et professionnels.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          <Link
            href="/discussions/pensee-intellectuelle"
            style={{ textDecoration: 'none' }}
            className="card"
            style={{
              padding: 16,
              background: '#fff',
              border: '1.5px solid var(--ligne)',
              borderRadius: 'var(--radius)',
            }}
          >
            <div style={{ fontSize: 24, marginBottom: 8 }}>🧠</div>
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>
              Pensée Intellectuelle
            </h3>
            <p style={{ fontSize: 13, color: 'var(--gris)' }}>
              Discussions pédagogiques avec les professionnels de l&apos;éducation
            </p>
          </Link>

          <Link
            href="/discussions/materiel-scolaire"
            style={{ textDecoration: 'none' }}
            className="card"
            style={{
              padding: 16,
              background: '#fff',
              border: '1.5px solid var(--ligne)',
              borderRadius: 'var(--radius)',
            }}
          >
            <div style={{ fontSize: 24, marginBottom: 8 }}>✏️</div>
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>
              Matériel Scolaire
            </h3>
            <p style={{ fontSize: 13, color: 'var(--gris)' }}>
              Parlez des fournitures, livres et équipements avec les librairies
            </p>
          </Link>
        </div>
      </div>

      <div style={{ background: 'var(--vert-clair)', padding: 20, borderRadius: 'var(--radius)', textAlign: 'center' }}>
        <p style={{ fontSize: 14, color: 'var(--gris)', margin: 0 }}>
          👉 Vous représentez un établissement, une librairie ou une bibliothèque ?
        </p>
        <Link href="/inscription" className="link-cta" style={{ display: 'inline-block', marginTop: 12 }}>
          Inscrivez votre structure →
        </Link>
      </div>
    </div>
  );
}
