'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase, CATEGORIES, REGIONS } from '../../lib/supabase';

function slugify(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function TableauDeBord() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [institution, setInstitution] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/connexion'); return; }
      setUser(user);
      const { data } = await supabase
        .from('institutions')
        .select('*')
        .eq('owner_id', user.id)
        .maybeSingle();
      setInstitution(data);
      setLoading(false);
    })();
  }, [router]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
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
      : { type: 'ok', text: 'Fiche enregistrée avec succès !' });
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
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" rows={4} defaultValue={institution?.description || ''} />
        </div>
        <div className="field">
          <label htmlFor="address">Adresse / quartier</label>
          <input id="address" name="address" defaultValue={institution?.address || ''} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="field">
            <label htmlFor="phone">Téléphone</label>
            <input id="phone" name="phone" defaultValue={institution?.phone || ''} />
          </div>
          <div className="field">
            <label htmlFor="whatsapp">WhatsApp</label>
            <input id="whatsapp" name="whatsapp" defaultValue={institution?.whatsapp || ''} />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" defaultValue={institution?.email || ''} />
          </div>
          <div className="field">
            <label htmlFor="website">Site web</label>
            <input id="website" name="website" defaultValue={institution?.website || ''} />
          </div>
        </div>
        <button className="btn-full" disabled={saving}>
          {saving ? 'Enregistrement…' : institution ? 'Mettre à jour ma fiche' : 'Publier ma fiche'}
        </button>
        {msg && <p className={`form-msg ${msg.type}`}>{msg.text}</p>}
      </form>
    </div>
  );
}
