import { notFound } from 'next/navigation';
import { supabase } from '../../../lib/supabase';

export const revalidate = 60;

export default async function ProfilBibliotheque({ params }) {
  const { slug } = await params;
  const { data: bib } = await supabase
    .from('bibliotheques')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!bib) notFound();

  return (
    <>
      <div className="profile-head">
        <div className="container">
          <div className="profile-head-row">
            {bib.logo_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="profile-logo" src={bib.logo_url} alt={`Logo ${bib.name}`} />
            )}
            <div>
              <div className="badges">
                {bib.specialties?.map((s) => (
                  <span key={s} className="badge cat">{s}</span>
                ))}
                {bib.verified && <span className="badge ver">Vérifié</span>}
              </div>
              <h1>{bib.name}</h1>
              <div className="meta">
                {bib.city}, région {bib.region}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container profile-grid">
        <div>
          <div className="panel">
            <h2>À propos</h2>
            <p>{bib.description || 'Aucune description pour le moment.'}</p>
            {bib.images?.length > 0 && (
              <>
                <h3 style={{ fontSize: 16, fontWeight: 800, marginTop: 20, marginBottom: 12 }}>
                  Collections & Locaux
                </h3>
                <div className="images-row">
                  {bib.images.map((url, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={url} alt={`${bib.name} — photo ${i + 1}`} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <aside>
          <div className="panel">
            <h2>Coordonnées</h2>
            {bib.address && (
              <div className="contact-line"><b>Adresse</b> {bib.address}</div>
            )}
            {bib.phone && (
              <div className="contact-line">
                <b>Téléphone</b> <a href={`tel:${bib.phone}`}>{bib.phone}</a>
              </div>
            )}
            {bib.whatsapp && (
              <div className="contact-line">
                <b>WhatsApp</b>{' '}
                <a href={`https://wa.me/${bib.whatsapp.replace(/\D/g, '')}`}>
                  {bib.whatsapp}
                </a>
              </div>
            )}
            {bib.email && (
              <div className="contact-line">
                <b>Email</b> <a href={`mailto:${bib.email}`}>{bib.email}</a>
              </div>
            )}
            {bib.website && (
              <div className="contact-line">
                <b>Site web</b>{' '}
                <a href={bib.website} target="_blank" rel="noopener noreferrer">
                  {bib.website.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
            {!bib.address && !bib.phone && !bib.email && !bib.whatsapp && (
              <p className="meta">Coordonnées non renseignées.</p>
            )}
            {bib.whatsapp && (
              <a
                className="btn-whatsapp"
                href={`https://wa.me/${bib.whatsapp.replace(/\D/g, '')}`}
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
