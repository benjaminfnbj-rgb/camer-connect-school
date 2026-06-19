import Link from 'next/link';

export default function LibraryCard({ item, type = 'librairie' }) {
  const baseUrl = type === 'librairie' ? '/librairies' : '/bibliotheques';
  const icon = type === 'librairie' ? '📚' : '📖';
  return (
    <Link href={`${baseUrl}/${item.slug}`} className="card">
      <div className="card-top">
        {item.logo_url
          ? <img className="card-logo" src={item.logo_url} alt="" />
          : <div className="card-logo-placeholder">{icon}</div>
        }
        <div className="badges">
          {item.specialties?.slice(0, 2).map(spec => (
            <span key={spec} className="badge cat" style={{ fontSize: 10 }}>{spec.slice(0, 14)}</span>
          ))}
          {item.verified && <span className="badge ver">✓ Vérifié</span>}
        </div>
      </div>
      <h3>{item.name}</h3>
      <div className="meta">📍 {item.city}, {item.region}</div>
      {item.description && <p className="desc">{item.description}</p>}
    </Link>
  );
}
