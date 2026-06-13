import { notFound } from 'next/navigation';
import { supabase, CATEGORIES } from '../../../lib/supabase';

export const revalidate = 60;

export default async function ProfilEtablissement({ params }) {
  const { slug } = await params;
  const { data: inst } = await supabase
    .from('institutions')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!inst) notFound();

  return (
    <>
      <div className="profile-head">
        <div className="container">
          <div className="profile-head-row">
            {inst.logo_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="profile-logo" src={inst.logo_url} alt={`Logo ${inst.name}`} />
            )}
            <div>
              <div className="badges">
                <span className="badge cat">{CATEGORIES[inst.category]?.label}</span>
                <span className="badge pub">{inst.status === 'public' ? 'Public' : 'Privé'}</span>
                {inst.verified && <span className="badge ver">Vérifié</span>}
              </div>
              <h1>{inst.name}</h1>
              <div className="meta">
                {inst.city}, région {inst.region}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container profile-grid">
        <div>
          <div className="panel">
            <h2>À propos</h2>
            <p>{inst.description || 'Aucune description pour le moment.'}</p>
            {inst.images?.length > 0 && (
              <div className="images-row">
                {inst.images.map((url, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={i} src={url} alt={`${inst.name} — photo ${i + 1}`} />
                ))}
              </div>
            )}
          </div>
        </div>

        <aside>
          <div className="panel">
            <h2>Contact</h2>
            {inst.address && (
              <div className="contact-line"><b>Adresse</b> {inst.address}</div>
            )}
            {inst.phone && (
              <div className="contact-line">
                <b>Téléphone</b> <a href={`tel:${inst.phone}`}>{inst.phone}</a>
              </div>
            )}
            {inst.whatsapp && (
              <div className="contact-line">
                <b>WhatsApp</b>{' '}
                <a href={`https://wa.me/${inst.whatsapp.replace(/\D/g, '')}`}>
                  {inst.whatsapp}
                </a>
              </div>
            )}
            {inst.email && (
              <div className="contact-line">
                <b>Email</b> <a href={`mailto:${inst.email}`}>{inst.email}</a>
              </div>
            )}
            {inst.website && (
              <div className="contact-line">
                <b>Site web</b>{' '}
                <a href={inst.website} target="_blank" rel="noopener noreferrer">
                  {inst.website.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
            {!inst.address && !inst.phone && !inst.email && !inst.whatsapp && (
              <p className="meta">Coordonnées non renseignées.</p>
            )}
            {inst.whatsapp && (
              <a
                className="btn-whatsapp"
                href={`https://wa.me/${inst.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Contacter sur WhatsApp
              </a>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
