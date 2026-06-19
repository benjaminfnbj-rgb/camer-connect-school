'use client';
import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

export default function Inscription() {
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  async function handleGoogle() {
    setGoogleLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${location.origin}/tableau-de-bord` },
    });
    if (error) { setMsg({ type: 'err', text: error.message }); setGoogleLoading(false); }
  }

  async function handleSubmit(e) {
    e.preventDefault(); setLoading(true); setMsg(null);
    const form = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signUp({
      email: form.get('email'), password: form.get('password'),
      options: { data: { full_name: form.get('full_name') } },
    });
    setLoading(false);
    if (error) setMsg({ type: 'err', text: error.message });
    else { setMsg({ type: 'ok', text: '✅ Compte créé ! Vérifiez votre email pour confirmer votre inscription.' }); e.target.reset(); }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🚀</div>
          <h1>Créer un compte</h1>
          <p className="note">Profil de base <b>gratuit</b> — passez Premium à tout moment</p>
        </div>

        <button onClick={handleGoogle} disabled={googleLoading}
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
            padding: '13px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)',
            background: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer',
            boxShadow: 'var(--shadow-sm)', marginBottom: 20, transition: 'box-shadow .15s' }}>
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          {googleLoading ? 'Redirection…' : 'S\'inscrire avec Google'}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          <span style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600 }}>ou par email</span>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="full_name">Votre nom complet</label>
            <input id="full_name" name="full_name" type="text" required />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="password">Mot de passe (8 caractères min.)</label>
            <input id="password" name="password" type="password" minLength={8} required autoComplete="new-password" />
          </div>
          <button className="btn-full" disabled={loading}>
            {loading ? 'Création…' : 'Créer mon compte'}
          </button>
          {msg && <p className={`form-msg ${msg.type}`}>{msg.text}</p>}
        </form>
        <p className="auth-alt">Déjà inscrit ? <Link href="/connexion">Se connecter</Link></p>
      </div>
    </div>
  );
}
