import Link from 'next/link';
import { CATEGORIES } from '../lib/supabase';

export default function InstitutionCard({ inst }) {
  return (
    <Link href={`/etablissements/${inst.slug}`} className="card">
      <div className="card-top">
        {inst.logo_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="card-logo" src={inst.logo_url} alt="" />
        )}
        <div className="badges">
          <span className="badge cat">{CATEGORIES[inst.category]?.label || inst.category}</span>
          <span className="badge pub">{inst.status === 'public' ? 'Public' : 'Privé'}</span>
          {inst.verified && <span className="badge ver">Vérifié</span>}
        </div>
      </div>
      <h3>{inst.name}</h3>
      <div className="meta">
        {inst.city}, {inst.region}
      </div>
      {inst.description && <p className="desc">{inst.description}</p>}
    </Link>
  );
}
