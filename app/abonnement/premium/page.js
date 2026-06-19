'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../lib/supabase';

export default function AbonnementPremium() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [phone, setPhone] = useState('');
  const [operator, setOperator] = useState('orange');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) router.push('/connexion');
      else setUser(user);
    });
  }, [router]);

  async function handlePay(e) {
    e.preventDefault();
    setLoading(true); setMsg(null);
    try {
      const res = await fetch('/api/payment/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, operator, amount: 5000, userId: user.id, plan: 'premium' }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur paiement');
      setSuccess(true);
    } catch (err) {
      setMsg({ type: 'err', text: err.message });
    }
    setLoading(false);
  }

  if (!user) return <div className="auth-wrap"><p>Chargement…</p></div>;

  if (success) return (
    <div className="auth-wrap">
      <div className="auth-card" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 56, marginBottom: 12 }}>🎉</div>
        <h1 style={{ color: 'var(--success)' }}>Paiement en attente</h1>
        <p className="note">Validez la notification Mobile Money reçue sur votre téléphone. Votre badge ⭐ sera activé automatiquement.</p>
        <button onClick={() => router.push('/tableau-de-bord')} className="btn-full" style={{ marginTop: 16 }}>
          Retour au tableau de bord
        </button>
      </div>
    </div>
  );

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div style={{ fontSize: 40 }}>⭐</div>
          <h1>Passer Premium</h1>
          <p className="note">5 000 FCFA / mois — Payez par Mobile Money</p>
        </div>
        <div style={{ background: 'var(--primary-bg)', border: '1px solid var(--primary-border)', borderRadius: 'var(--radius-sm)', padding: 14, marginBottom: 20 }}>
          <b style={{ fontSize: 13 }}>Inclus dans Premium :</b>
          <ul style={{ marginTop: 8, paddingLeft: 18, fontSize: 13, color: 'var(--muted)', lineHeight: 2 }}>
            <li>Badge étoile dorée ⭐ visible sur votre profil</li>
            <li>Priorité dans les résultats de recherche</li>
            <li>Jusqu'à 5 photos</li>
            <li>Statistiques de visites mensuelles</li>
          </ul>
        </div>
        <form onSubmit={handlePay}>
          <div className="field">
            <label>Opérateur</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[{ id: 'orange', label: '🟠 Orange Money' }, { id: 'mtn', label: '🟡 MTN MoMo' }].map(op => (
                <button key={op.id} type="button" onClick={() => setOperator(op.id)}
                  style={{ padding: '12px', borderRadius: 'var(--radius-sm)', fontWeight: 700, cursor: 'pointer',
                    border: `2px solid ${operator === op.id ? 'var(--primary)' : 'var(--border)'}`,
                    background: operator === op.id ? 'var(--primary-bg)' : '#fff',
                    color: operator === op.id ? 'var(--primary)' : 'var(--ink)' }}>
                  {op.label}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label htmlFor="phone">Numéro Mobile Money</label>
            <input id="phone" type="tel" required value={phone} onChange={e => setPhone(e.target.value)} placeholder="6XX XX XX XX" inputMode="tel" />
          </div>
          <div style={{ background: 'var(--accent-bg)', border: '1px solid #fde68a', borderRadius: 'var(--radius-sm)', padding: 14, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700 }}>Total</span>
            <span style={{ fontSize: 22, fontWeight: 900, color: 'var(--accent-dark)' }}>5 000 FCFA</span>
          </div>
          <button className="btn-full" disabled={loading || !phone.trim()}
            style={{ background: 'linear-gradient(135deg, var(--accent), #fbbf24)', color: 'var(--primary-dark)' }}>
            {loading ? '⏳ Traitement…' : `Payer par ${operator === 'orange' ? 'Orange Money' : 'MTN MoMo'}`}
          </button>
          {msg && <p className={`form-msg ${msg.type}`}>{msg.text}</p>}
        </form>
      </div>
    </div>
  );
}
