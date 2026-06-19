import Link from 'next/link';
import { CATEGORIES } from '../lib/supabase';

const CAT_ICONS = { superieur: '🎓', formation_pro: '🔧', secondaire: '📐', primaire: '✏️', creche: '🧸' };

export default function InstitutionCard({ inst }) {
  const isPremium = inst.plan_id === 'premium' || inst.featured;
  return (
    <Link href={`/etablissements/${inst.slug}`} className="card" style={isPremium ? { borderColor: '#fbbf24', boxShadow: '0 4px 16px rgba(245,158,11,.15)' } : {}}>
      {isPremium && (
        <div style={{ position: 'absolute', top: 12, right: 12, fontSize: 18, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,.2))' }}>⭐</div>
      )}
      <div className="card-top">
        {inst.logo_url
          ? <img className="card-logo" src={inst.logo_url} alt="" />
          : <div className="card-logo-placeholder">{CAT_ICONS[inst.category] || '🏫'}</div>
        }
        <div className="badges">
          <span className="badge cat">{CATEGORIES[inst.category]?.label || inst.category}</span>
          <span className="badge pub">{inst.status === 'public' ? 'Public' : 'Privé'}</span>
          {inst.verified && <span className="badge ver">✓ Vérifié</span>}
          {isPremium && <span className="badge premium">⭐ Premium</span>}
        </div>
      </div>
      <h3>{inst.name}</h3>
      <div className="meta">📍 {inst.city}, {inst.region}</div>
      {inst.description && <p className="desc">{inst.description}</p>}
    </Link>
  );
}
