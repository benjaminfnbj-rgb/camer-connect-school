import Link from 'next/link';
import { CATEGORIES } from '../lib/supabase';

export default function InstitutionCard({ inst }) {
  return (
    <Link href={`/etablissements/${inst.slug}`} className="card">
      <div className="badges">
        <span className="badge cat">{CATEGORIES[inst.category]?.label || inst.category}</span>
        <span className="badge pub">{inst.status === 'public' ? 'Public' : 'Privé'}</span>
        {inst.verified && <span className="badge ver">Vérifié</span>}
      </div>
      <h3>{inst.name}</h3>
      <div className="meta">
        {inst.city}, {inst.region}
      </div>
      {inst.description && <p className="desc">{inst.description}</p>}
    </Link>
  );
}
