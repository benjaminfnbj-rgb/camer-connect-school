import { supabase, REGIONS } from '../../lib/supabase';
import LibraryCard from '../../components/LibraryCard';

export const revalidate = 60;
export const metadata = { title: 'Bibliothèques du Cameroun — Camer Connect School' };

const SPECIALTIES = [
  'jeunesse', 'sciences', 'littérature', 'ressources numériques',
  'formation', 'histoire', 'économie'
];

export default async function Bibliotheques({ searchParams }) {
  const params = await searchParams;
  const q = params?.q || '';
  const region = params?.region || '';
  const specialty = params?.specialty || '';

  let query = supabase.from('bibliotheques').select('*').order('verified', { ascending: false }).order('name');
  if (q) query = query.or(`name.ilike.%${q}%,city.ilike.%${q}%`);
  if (region) query = query.eq('region', region);
  if (specialty) query = query.contains('specialties', [specialty]);

  const { data: bibliotheques } = await query;

  return (
    <div className="section container">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 6 }}>
          📖 Bibliothèques du Cameroun
        </h1>
        <p style={{ fontSize: 15, color: 'var(--gris)' }}>
          Découvrez les espaces de lecture, ressources documentaires et collections près de chez vous
        </p>
      </div>

      <form className="filters" method="get">
        <input type="search" name="q" defaultValue={q} placeholder="Nom ou ville…" />
        <select name="region" defaultValue={region}>
          <option value="">Toutes régions</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <select name="specialty" defaultValue={specialty}>
          <option value="">Toutes spécialités</option>
          {SPECIALTIES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button type="submit">Filtrer</button>
      </form>

      {bibliotheques && bibliotheques.length > 0 ? (
        <div className="grid">
          {bibliotheques.map((bib) => (
            <LibraryCard key={bib.id} item={bib} type="bibliotheque" />
          ))}
        </div>
      ) : (
        <div className="empty">
          Aucune bibliothèque ne correspond à cette recherche.
          <br />
          Essayez d&apos;élargir vos filtres ou inscrivez la vôtre ! 🚀
        </div>
      )}
    </div>
  );
}
