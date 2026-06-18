import Link from 'next/link';
import { supabase, CATEGORIES } from '../lib/supabase';
import InstitutionCard from '../components/InstitutionCard';

export const revalidate = 60;

export default async function Home() {
  const { data: featured } = await supabase
    .from('institutions')
    .select('*')
    .order('featured', { ascending: false })
    .order('verified', { ascending: false })
    .limit(6);

  const { data: concours } = await supabase
    .from('concours')
    .select('*')
    .eq('published', true)
    .order('deadline', { ascending: true })
    .limit(3);

  return (
    <>
      <section className="hero">
        <div className="hero-gradient" />
        <div className="container hero-inner">
          <span className="eyebrow">🎓 Annuaire national de l&apos;éducation camerounaise</span>
          <h1 className="title">
            Trouvez la bonne école,<br /> <em>partout au Cameroun</em>.
          </h1>
          <p className="sub">
            Universités, lycées, écoles primaires, crèches et centres de formation :
            accédez aux profils complets, contacts directs et concours d&apos;entrée
            en un clic.
          </p>
          <form className="searchbar" action="/etablissements">
            <input
              type="search"
              name="q"
              placeholder="Nom d'une école, une région…"
              aria-label="Rechercher un établissement"
              autoComplete="off"
            />
            <button type="submit">
              <span>Rechercher</span>
            </button>
          </form>
          <div className="tabs-container">
            <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--gris)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Explorer par catégorie
            </p>
            <div className="tabs">
              {Object.entries(CATEGORIES).map(([key, c]) => (
                <Link key={key} href={`/etablissements?categorie=${key}`} className="tab">
                  <span>{c.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <h2>Établissements récents</h2>
            <p style={{ fontSize: 14, color: 'var(--gris)', marginTop: 4 }}>Découvrez les fiches les plus consultées</p>
          </div>
          <Link href="/etablissements" className="link-cta">Voir tous les établissements →</Link>
        </div>
        {featured && featured.length > 0 ? (
          <div className="grid">
            {featured.map((inst) => (
              <InstitutionCard key={inst.id} inst={inst} />
            ))}
          </div>
        ) : (
          <div className="empty">Aucun établissement n&apos;est encore enregistré. Soyez le premier ! 🚀</div>
        )}
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <h2>Concours & examens</h2>
            <p style={{ fontSize: 14, color: 'var(--gris)', marginTop: 4 }}>Préparez vos intégrations aux grandes écoles et la fonction publique</p>
          </div>
          <Link href="/concours" className="link-cta">Tous les concours →</Link>
        </div>
        {concours && concours.length > 0 ? (
          <div className="grid">
            {concours.map((c) => (
              <div key={c.id} className="card card-concours">
                <div className="badges">
                  <span className="badge concours">
                    {c.category === 'grandes_ecoles' ? '🎯 Grandes écoles' : '🏛️ Fonction publique'}
                  </span>
                </div>
                <h3>{c.title}</h3>
                {c.organizer && <div className="meta">{c.organizer}</div>}
                {c.description && <p className="desc">{c.description}</p>}
                {c.deadline && (
                  <div style={{ marginTop: 12, fontSize: 13, fontWeight: 700, color: 'var(--laterite)', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span>📅</span>
                    Limite : {new Date(c.deadline).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty">Aucun concours n&apos;est actuellement publié.</div>
        )}
      </section>

      <section style={{ background: 'linear-gradient(135deg, var(--vert) 0%, var(--vert-fonce) 100%)', padding: '60px 0', marginTop: 40 }}>
        <div className="container" style={{ color: '#fff', textAlign: 'center' }}>
          <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: 12, letterSpacing: -0.8 }}>
            Vous êtes un établissement ?
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,.88)', marginBottom: 24, maxWidth: 560, margin: '0 auto 28px' }}>
            Créez votre fiche gratuite, ajoutez vos photos et contacts, et devenez visible pour tous les parents et élèves du Cameroun.
          </p>
          <Link href="/inscription" className="btn-large">
            Inscrire mon établissement gratuitement
          </Link>
        </div>
      </section>
    </>
  );
}
