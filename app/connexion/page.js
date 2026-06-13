'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

export default function Connexion() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    const form = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({
      email: form.get('email'),
      password: form.get('password'),
    });
    setLoading(false);
    if (error) setMsg({ type: 'err', text: 'Email ou mot de passe incorrect.' });
    else router.push('/tableau-de-bord');
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h1>Connexion</h1>
        <p className="note">Accédez à l&apos;espace de gestion de votre établissement.</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="password">Mot de passe</label>
            <input id="password" name="password" type="password" required autoComplete="current-password" />
          </div>
          <button className="btn-full" disabled={loading}>
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
          {msg && <p className={`form-msg ${msg.type}`}>{msg.text}</p>}
        </form>
        <p className="auth-alt">
          Pas encore de compte ? <Link href="/inscription">Inscrire mon école</Link>
        </p>
      </div>
    </div>
  );
}
