import Link from 'next/link';
import { supabase, CATEGORIES } from '../lib/supabase';
import InstitutionCard from '../components/InstitutionCard';

export const revalidate = 60;

const CAT_ICONS = { superieur: '🎓', formation_pro: '🔧', secondaire: '📐', primaire: '✏️', creche: '🧸' };

export default async function Home() {
  const { data: featured } = await supabase.from('institutions').select('*')
    .order('featured', { ascending: false }).order('verified', { ascending: false }).limit(6);
  const { data: concours } = await supabase.from('concours').select('*')
    .eq('published', true).order('deadline', { ascending: true }).limit(3);
  const [instCount, libCount, bibCount] = await Promise.all([
    supabase.from('institutions').select('id', { count: 'exact', head: true }),
    supabase.from('librairies').select('id', { count: 'exact', head: true }),
    supabase.from('bibliotheques').select('id', { count: 'exact', head: true }),
  ]);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
        <div className="container hero-inner">
          <div className="hero-badge">
            <span className="dot" /> Plateforme éducative n°1 au Cameroun
          </div>
          <h1 className="title">
            Trouvez la bonne école,<br /><em>partout au Cameroun</em>.
          </h1>
          <p className="sub">
            Universités, lycées, librairies et bibliothèques — profils complets,
            contacts directs et concours d&apos;entrée réunis en un seul endroit.
          </p>
          <div className="hero-actions">
            <Link href="/etablissements" className="btn-primary">Parcourir l&apos;annuaire</Link>
            <Link href="/inscription" className="btn-ghost">Inscrire mon école →</Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-num">{instCount.count || 0}+</div>
              <div className="hero-stat-label">Établissements</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">{libCount.count || 0}+</div>
              <div className="hero-stat-label">Librairies</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">{bibCount.count || 0}+</div>
              <div className="hero-stat-label">Bibliothèques</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">10</div>
              <div className="hero-stat-label">Régions couvertes</div>
            </div>
          </div>
          <div className="tabs-container">
            <p className="tabs-label">Explorer par type</p>
            <div className="tabs">
              {Object.entries(CATEGORIES).map(([key, c]) => (
                <Link key={key} href={`/etablissements?categorie=${key}`} className="tab">
                  <span className="tab-icon">{CAT_ICONS[key]}</span> {c.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACCESS */}
      <div className="cats-section">
        <div className="container">
          <div className="cats-inner">
            <Link href="/etablissements" className="cat-pill"><span className="cat-icon">🏫</span>Établissements</Link>
            <Link href="/librairies" className="cat-pill"><span className="cat-icon">📚</span>Librairies</Link>
            <Link href="/bibliotheques" className="cat-pill"><span className="cat-icon">📖</span>Bibliothèques</Link>
            <Link href="/concours" className="cat-pill"><span className="cat-icon">🎯</span>Concours</Link>
            <Link href="/espace-etudiant" className="cat-pill"><span className="cat-icon">👨‍🎓</span>Espace Étudiant</Link>
            <Link href="/discussions/pensee-intellectuelle" className="cat-pill"><span className="cat-icon">🧠</span>Discussions</Link>
          </div>
        </div>
      </div>

      {/* ÉTABLISSEMENTS */}
      <section className="section container">
        <div className="section-head">
          <div>
            <h2>Établissements <span>scolaires</span></h2>
            <p>Les fiches les plus consultées sur la plateforme</p>
          </div>
          <Link href="/etablissements" className="link-cta">Voir tous →</Link>
        </div>
        {featured && featured.length > 0 ? (
          <div className="grid">
            {featured.map(inst => <InstitutionCard key={inst.id} inst={inst} />)}
          </div>
        ) : (
          <div className="empty">
            <div style={{ fontSize: 40 }}>🏫</div>
            <p>Aucun établissement encore. Soyez le premier !</p>
          </div>
        )}
      </section>

      {/* CONCOURS */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Concours <span>& examens</span></h2>
              <p>Grandes écoles et concours de la fonction publique</p>
            </div>
            <Link href="/concours" className="link-cta">Tous les concours →</Link>
          </div>
          {concours && concours.length > 0 ? (
            <div className="grid">
              {concours.map(c => (
                <div key={c.id} className="card card-concours">
                  <div className="badges">
                    <span className="badge concours">
                      {c.category === 'grandes_ecoles' ? '🎯 Grandes écoles' : '🏛️ Fonction publique'}
                    </span>
                  </div>
                  <h3>{c.title}</h3>
                  {c.organizer && <div className="meta">🏛 {c.organizer}</div>}
                  {c.description && <p className="desc">{c.description}</p>}
                  {c.deadline && (
                    <div style={{ marginTop: 12, fontSize: 13, fontWeight: 700, color: 'var(--danger)', display: 'flex', gap: 6 }}>
                      📅 Limite : {new Date(c.deadline).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="empty"><div style={{ fontSize: 40 }}>🎯</div><p>Aucun concours actuellement.</p></div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="cta-banner-inner">
          <h2>Votre établissement mérite d&apos;être visible 🚀</h2>
          <p>Rejoignez la plateforme et connectez-vous avec des milliers de familles et d&apos;étudiants camerounais.</p>
          <Link href="/inscription" className="btn-large">Inscrire mon établissement gratuitement</Link>
        </div>
      </section>
    </>
  );
}
