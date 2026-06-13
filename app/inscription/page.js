'use client';

import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

export default function Inscription() {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    const form = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signUp({
      email: form.get('email'),
      password: form.get('password'),
      options: { data: { full_name: form.get('full_name') } },
    });
    setLoading(false);
    if (error) {
      setMsg({ type: 'err', text: error.message });
    } else {
      setMsg({
        type: 'ok',
        text: 'Compte créé ! Vérifiez votre boîte mail pour confirmer votre adresse, puis connectez-vous.',
      });
      e.target.reset();
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h1>Inscrire mon établissement</h1>
        <p className="note">
          Créez votre compte gestionnaire, puis ajoutez la fiche de votre école depuis votre
          tableau de bord. Le profil de base est gratuit.
        </p>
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
        <p className="auth-alt">
          Déjà inscrit ? <Link href="/connexion">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}
