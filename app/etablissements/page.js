import { supabase, CATEGORIES, REGIONS } from '../../lib/supabase';
import InstitutionCard from '../../components/InstitutionCard';

export const revalidate = 60;

export const metadata = { title: 'Établissements — Camer Connect School' };

export default async function Etablissements({ searchParams }) {
  const params = await searchParams;
  const q = params?.q || '';
  const categorie = params?.categorie || '';
  const region = params?.region || '';
  const statut = params?.statut || '';

  let query = supabase.from('institutions').select('*').order('featured', { ascending: false }).order('name');
  if (q) query = query.or(`name.ilike.%${q}%,city.ilike.%${q}%`);
  if (categorie) query = query.eq('category', categorie);
  if (region) query = query.eq('region', region);
  if (statut) query = query.eq('status', statut);

  const { data: institutions } = await query;

  return (
    <div className="section container">
      <div className="section-head">
        <h2>Établissements {institutions ? `(${institutions.length})` : ''}</h2>
      </div>

      <form className="filters" method="get">
        <input type="search" name="q" defaultValue={q} placeholder="Nom ou ville…" />
        <select name="categorie" defaultValue={categorie}>
          <option value="">Toutes catégories</option>
          {Object.entries(CATEGORIES).map(([key, c]) => (
            <option key={key} value={key}>{c.label}</option>
          ))}
        </select>
        <select name="region" defaultValue={region}>
          <option value="">Toutes régions</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <select name="statut" defaultValue={statut}>
          <option value="">Public & privé</option>
          <option value="public">Public</option>
          <option value="prive">Privé</option>
        </select>
        <button type="submit">Filtrer</button>
      </form>

      {institutions && institutions.length > 0 ? (
        <div className="grid">
          {institutions.map((inst) => (
            <InstitutionCard key={inst.id} inst={inst} />
          ))}
        </div>
      ) : (
        <div className="empty">
          Aucun établissement ne correspond à cette recherche.
          <br />
          Essayez d&apos;élargir vos filtres.
        </div>
      )}
    </div>
  );
}
