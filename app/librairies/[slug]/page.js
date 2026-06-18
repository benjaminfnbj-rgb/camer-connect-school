import { notFound } from 'next/navigation';
import { supabase } from '../../../lib/supabase';

export const revalidate = 60;

export default async function ProfilLibrairie({ params }) {
  const { slug } = await params;
  const { data: lib } = await supabase
    .from('librairies')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!lib) notFound();

  return (
    <>
      <div className="profile-head">
        <div className="container">
          <div className="profile-head-row">
            {lib.logo_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="profile-logo" src={lib.logo_url} alt={`Logo ${lib.name}`} />
            )}
            <div>
              <div className="badges">
                {lib.specialties?.map((s) => (
                  <span key={s} className="badge cat">{s}</span>
                ))}
                {lib.verified && <span className="badge ver">Vérifié</span>}
              </div>
              <h1>{lib.name}</h1>
              <div className="meta">
                {lib.city}, région {lib.region}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container profile-grid">
        <div>
          <div className="panel">
            <h2>À propos</h2>
            <p>{lib.description || 'Aucune description pour le moment.'}</p>
            {lib.images?.length > 0 && (
              <>
                <h3 style={{ fontSize: 16, fontWeight: 800, marginTop: 20, marginBottom: 12 }}>
                  Photos & Produits
                </h3>
                <div className="images-row">
                  {lib.images.map((url, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={url} alt={`${lib.name} — photo ${i + 1}`} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <aside>
          <div className="panel">
            <h2>Coordonnées</h2>
            {lib.address && (
              <div className="contact-line"><b>Adresse</b> {lib.address}</div>
            )}
            {lib.phone && (
              <div className="contact-line">
                <b>Téléphone</b> <a href={`tel:${lib.phone}`}>{lib.phone}</a>
              </div>
            )}
            {lib.whatsapp && (
              <div className="contact-line">
                <b>WhatsApp</b>{' '}
                <a href={`https://wa.me/${lib.whatsapp.replace(/\D/g, '')}`}>
                  {lib.whatsapp}
                </a>
              </div>
            )}
            {lib.email && (
              <div className="contact-line">
                <b>Email</b> <a href={`mailto:${lib.email}`}>{lib.email}</a>
              </div>
            )}
            {lib.website && (
              <div className="contact-line">
                <b>Site web</b>{' '}
                <a href={lib.website} target="_blank" rel="noopener noreferrer">
                  {lib.website.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
            {!lib.address && !lib.phone && !lib.email && !lib.whatsapp && (
              <p className="meta">Coordonnées non renseignées.</p>
            )}
            {lib.whatsapp && (
              <a
                className="btn-whatsapp"
                href={`https://wa.me/${lib.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                💬 Contacter sur WhatsApp
              </a>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
