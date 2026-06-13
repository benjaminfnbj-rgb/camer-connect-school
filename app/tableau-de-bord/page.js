'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase, CATEGORIES, REGIONS } from '../../lib/supabase';

function slugify(s) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

async function uploadFile(file, prefix) {
  const ext = file.name.split('.').pop().toLowerCase();
  const path = `${prefix}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from('institution-images').upload(path, file, {
    cacheControl: '3600', contentType: file.type,
  });
  if (error) throw error;
  const { data } = supabase.storage.from('institution-images').getPublicUrl(path);
  return data.publicUrl;
}

export default function TableauDeBord() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [institution, setInstitution] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState(null);
  const [logoUrl, setLogoUrl] = useState(null);
  const [images, setImages] = useState([]);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/connexion'); return; }
      setUser(user);
      const { data } = await supabase.from('institutions').select('*')
        .eq('owner_id', user.id).maybeSingle();
      if (data) {
        setInstitution(data);
        setLogoUrl(data.logo_url || null);
        setImages(data.images || []);
      }
      setLoading(false);
    })();
  }, [router]);

  async function handleLogoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) { setMsg({ type: 'err', text: 'Logo trop lourd (4 Mo max).' }); return; }
    setUploading(true); setMsg(null);
    try {
      const url = await uploadFile(file, user.id + '/logo');
      setLogoUrl(url);
      setMsg({ type: 'ok', text: 'Logo téléversé. N\'oubliez pas d\'enregistrer la fiche.' });
    } catch {
      setMsg({ type: 'err', text: 'Échec du téléversement du logo. Réessayez.' });
    }
    setUploading(false);
  }

  async function handleImagesChange(e) {
    const files = Array.from(e.target.files || []).slice(0, 3 - images.length);
    if (files.length === 0) return;
    setUploading(true); setMsg(null);
    try {
      const urls = [];
      for (const file of files) {
        if (file.size > 4 * 1024 * 1024) continue;
        urls.push(await uploadFile(file, user.id + '/photos'));
      }
      setImages((prev) => [...prev, ...urls].slice(0, 3));
      setMsg({ type: 'ok', text: 'Photo(s) téléversée(s). N\'oubliez pas d\'enregistrer la fiche.' });
    } catch {
      setMsg({ type: 'err', text: 'Échec du téléversement. Vérifiez votre connexion et réessayez.' });
    }
    setUploading(false);
    e.target.value = '';
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true); setMsg(null);
    const form = new FormData(e.currentTarget);
    const payload = {
      name: form.get('name'),
      category: form.get('category'),
      status: form.get('status'),
      region: form.get('region'),
      city: form.get('city'),
      description: form.get('description'),
      address: form.get('address'),
      phone: form.get('phone'),
      whatsapp: form.get('whatsapp'),
      email: form.get('email'),
      website: form.get('website'),
      logo_url: logoUrl,
      images,
      owner_id: user.id,
    };

    let error;
    if (institution) {
      ({ error } = await supabase.from('institutions').update(payload).eq('id', institution.id));
    } else {
      payload.slug = slugify(payload.name) + '-' + Math.random().toString(36).slice(2, 6);
      const res = await supabase.from('institutions').insert(payload).select().single();
      error = res.error;
      if (res.data) setInstitution(res.data);
    }
    setSaving(false);
    setMsg(error
      ? { type: 'err', text: "Erreur lors de l'enregistrement : " + error.message }
      : { type: 'ok', text: 'Fiche enregistrée ! Elle est visible publiquement.' });
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push('/');
  }

  if (loading) return <div className="auth-wrap"><p>Chargement…</p></div>;

  return (
    <div className="section container" style={{ maxWidth: 720 }}>
      <div className="section-head">
        <h2>{institution ? 'Ma fiche établissement' : 'Créer ma fiche établissement'}</h2>
        <button onClick={handleLogout} style={{ background: 'none', border: 0, color: 'var(--laterite)', fontWeight: 700 }}>
          Déconnexion
        </button>
      </div>

      {institution && (
        <p style={{ marginBottom: 18, fontSize: 14 }}>
          Votre fiche est en ligne :{' '}
          <a href={`/etablissements/${institution.slug}`} style={{ color: 'var(--vert)', fontWeight: 700 }}>
            voir la page publique →
          </a>
        </p>
      )}

      <form onSubmit={handleSave} className="auth-card">
        <div className="field">
          <label htmlFor="name">Nom de l&apos;établissement *</label>
          <input id="name" name="name" required defaultValue={institution?.name || ''} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="field">
            <label htmlFor="category">Catégorie *</label>
            <select id="category" name="category" required defaultValue={institution?.category || ''}>
              <option value="" disabled>Choisir…</option>
              {Object.entries(CATEGORIES).map(([k, c]) => (
                <option key={k} value={k}>{c.label}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="status">Statut *</label>
            <select id="status" name="status" required defaultValue={institution?.status || 'prive'}>
              <option value="prive">Privé</option>
              <option value="public">Public</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="region">Région *</label>
            <select id="region" name="region" required defaultValue={institution?.region || ''}>
              <option value="" disabled>Choisir…</option>
              {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="city">Ville *</label>
            <input id="city" name="city" required defaultValue={institution?.city || ''} />
          </div>
        </div>

        <div className="field">
          <label>Logo de l&apos;établissement</label>
          <div className="upload-zone">
            <input type="file" accept="image/*" onChange={handleLogoChange} disabled={uploading} />
            <p className="hint" style={{ fontSize: 12, color: 'var(--gris)', marginTop: 6 }}>JPG ou PNG, 4 Mo max</p>
          </div>
          {logoUrl && (
            <div className="upload-preview">
              <div className="thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logoUrl} alt="Logo" />
                <button type="button" className="thumb-remove" aria-label="Retirer le logo" onClick={() => setLogoUrl(null)}>×</button>
              </div>
            </div>
          )}
        </div>

        <div className="field">
          <label>Photos ({images.length}/3) — école, flyer, locaux…</label>
          <div className="upload-zone">
            <input type="file" accept="image/*" multiple onChange={handleImagesChange} disabled={uploading || images.length >= 3} />
            <p className="hint" style={{ fontSize: 12, color: 'var(--gris)', marginTop: 6 }}>
              {images.length >= 3 ? 'Maximum atteint — retirez une photo pour en ajouter une autre.' : 'Jusqu\u2019à 3 photos, 4 Mo max chacune'}
            </p>
          </div>
          {images.length > 0 && (
            <div className="upload-preview">
              {images.map((url, i) => (
                <div className="thumb" key={url}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt={`Photo ${i + 1}`} />
                  <button type="button" className="thumb-remove" aria-label={`Retirer la photo ${i + 1}`}
                    onClick={() => setImages(images.filter((u) => u !== url))}>×</button>
                </div>
              ))}
            </div>
          )}
          {uploading && <p className="progress-note">Téléversement en cours…</p>}
        </div>

        <div className="field">
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" rows={4} defaultValue={institution?.description || ''}
            placeholder="Présentez votre établissement : filières, niveaux, points forts…" />
        </div>
        <div className="field">
          <label htmlFor="address">Adresse / quartier</label>
          <input id="address" name="address" defaultValue={institution?.address || ''} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="field">
            <label htmlFor="phone">Téléphone</label>
            <input id="phone" name="phone" inputMode="tel" defaultValue={institution?.phone || ''} placeholder="+237 6XX XX XX XX" />
          </div>
          <div className="field">
            <label htmlFor="whatsapp">WhatsApp</label>
            <input id="whatsapp" name="whatsapp" inputMode="tel" defaultValue={institution?.whatsapp || ''} placeholder="+237 6XX XX XX XX" />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" defaultValue={institution?.email || ''} />
          </div>
          <div className="field">
            <label htmlFor="website">Site web</label>
            <input id="website" name="website" defaultValue={institution?.website || ''} placeholder="https://…" />
          </div>
        </div>

        <button className="btn-full" disabled={saving || uploading}>
          {saving ? 'Enregistrement…' : institution ? 'Mettre à jour ma fiche' : 'Publier ma fiche'}
        </button>
        {msg && <p className={`form-msg ${msg.type}`}>{msg.text}</p>}
      </form>
    </div>
  );
}
