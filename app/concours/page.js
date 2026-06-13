import { supabase } from '../../lib/supabase';

export const revalidate = 60;

export const metadata = { title: 'Concours — Camer Connect School' };

const CATS = {
  grandes_ecoles: 'Concours des grandes écoles',
  fonction_publique: 'Concours de la fonction publique',
};

export default async function Concours() {
  const { data: concours } = await supabase
    .from('concours')
    .select('*')
    .eq('published', true)
    .order('deadline', { ascending: true });

  const grouped = { grandes_ecoles: [], fonction_publique: [] };
  (concours || []).forEach((c) => grouped[c.category]?.push(c));

  return (
    <div className="section container">
      <div className="section-head">
        <h2>Concours au Cameroun</h2>
      </div>

      {Object.entries(CATS).map(([key, label]) => (
        <section key={key} style={{ marginBottom: 36 }}>
          <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 14 }}>{label}</h2>
          {grouped[key].length > 0 ? (
            <div className="grid">
              {grouped[key].map((c) => (
                <div key={c.id} className="card">
                  <h3>{c.title}</h3>
                  <div className="meta">
                    {c.organizer}
                    {c.deadline &&
                      ` · Dépôt avant le ${new Date(c.deadline).toLocaleDateString('fr-FR')}`}
                  </div>
                  <p className="desc">{c.description}</p>
                  {c.official_link && (
                    <a
                      href={c.official_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--vert)', fontWeight: 700, fontSize: 14 }}
                    >
                      Lien officiel →
                    </a>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="empty">Aucun concours publié dans cette catégorie pour l&apos;instant.</div>
          )}
        </section>
      ))}
    </div>
  );
}
