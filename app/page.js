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
        <div className="container hero-inner">
          <span className="eyebrow">Annuaire national de l&apos;éducation</span>
          <h1 className="title">
            Trouvez la bonne école, <em>partout au Cameroun</em>.
          </h1>
          <p className="sub">
            Universités, lycées, écoles primaires, crèches et centres de formation :
            profils, contacts et concours, réunis au même endroit.
          </p>
          <form className="searchbar" action="/etablissements">
            <input
              type="search"
              name="q"
              placeholder="Nom d'une école, une ville…"
              aria-label="Rechercher un établissement"
            />
            <button type="submit">Rechercher</button>
          </form>
          <div className="tabs">
            {Object.entries(CATEGORIES).map(([key, c]) => (
              <Link key={key} href={`/etablissements?categorie=${key}`} className="tab">
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <h2>Établissements à découvrir</h2>
          <Link href="/etablissements">Tout voir →</Link>
        </div>
        <div className="grid">
          {(featured || []).map((inst) => (
            <InstitutionCard key={inst.id} inst={inst} />
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <h2>Concours à venir</h2>
          <Link href="/concours">Tous les concours →</Link>
        </div>
        <div className="grid">
          {(concours || []).map((c) => (
            <div key={c.id} className="card">
              <div className="badges">
                <span className="badge concours">
                  {c.category === 'grandes_ecoles' ? 'Grandes écoles' : 'Fonction publique'}
                </span>
              </div>
              <h3>{c.title}</h3>
              <div className="meta">
                {c.organizer}
                {c.deadline &&
                  ` · Limite : ${new Date(c.deadline).toLocaleDateString('fr-FR')}`}
              </div>
              <p className="desc">{c.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
