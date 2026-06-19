import Link from 'next/link';
import { supabase } from '../../lib/supabase';

export const metadata = { title: 'Abonnements — Camer Connect School' };

export default async function Tarifs() {
  const { data: plans } = await supabase.from('plans').select('*').order('sort_order');

  return (
    <div className="section container" style={{ maxWidth: 860 }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <div className="hero-badge" style={{ background: 'var(--primary-bg)', color: 'var(--primary)', border: '1px solid var(--primary-border)', display: 'inline-flex', marginBottom: 16 }}>
          <span>💳</span> Tarifs transparents
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: -1, marginBottom: 12 }}>
          Choisissez votre plan
        </h1>
        <p style={{ fontSize: 16, color: 'var(--muted)', maxWidth: 500, margin: '0 auto' }}>
          Visibilité de base gratuite pour tous. Passez Premium pour être en tête de liste et obtenir un badge étoile dorée ⭐
        </p>
      </div>

      <div className="pricing-grid">
        {(plans || []).map((plan) => (
          <div key={plan.id} className={`pricing-card ${plan.id === 'premium' ? 'popular' : ''}`}>
            {plan.id === 'premium' && (
              <div className="pricing-popular-badge">⭐ Recommandé</div>
            )}
            <div className="pricing-icon">
              {plan.id === 'basique' ? '🏫' : '⭐'}
            </div>
            <div className="pricing-name">{plan.name}</div>
            <div className="pricing-price">
              {plan.price_fcfa === 0 ? (
                <>Gratuit</>
              ) : (
                <>{plan.price_fcfa.toLocaleString('fr-FR')} <span>FCFA/mois</span></>
              )}
            </div>
            <ul className="pricing-features">
              {(Array.isArray(plan.features) ? plan.features : JSON.parse(plan.features || '[]')).map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
            <Link
              href={plan.id === 'basique' ? '/inscription' : '/abonnement/premium'}
              className="btn-full"
              style={{
                display: 'block', textAlign: 'center',
                background: plan.id === 'premium'
                  ? 'linear-gradient(135deg, var(--accent), #fbbf24)'
                  : 'linear-gradient(135deg, var(--primary), var(--primary-light))',
                color: plan.id === 'premium' ? 'var(--primary-dark)' : '#fff',
                padding: '14px', borderRadius: 'var(--radius-sm)',
                fontWeight: 800, fontSize: 15, marginTop: 4,
                boxShadow: plan.id === 'premium' ? 'var(--shadow-accent)' : 'var(--shadow)',
              }}
            >
              {plan.id === 'basique' ? 'Commencer gratuitement' : 'Passer Premium ⭐'}
            </Link>
          </div>
        ))}
      </div>

      <div className="panel" style={{ marginTop: 40, textAlign: 'center' }}>
        <p style={{ fontSize: 15, color: 'var(--muted)' }}>
          💳 Paiement sécurisé par <b>Orange Money</b> et <b>MTN Mobile Money</b> via Campay.<br />
          Reçu PDF téléchargeable immédiatement après paiement.
        </p>
        <p style={{ marginTop: 12, fontSize: 13, color: 'var(--muted-2)' }}>
          Des questions ? Contactez-nous : <a href="mailto:contact@comconnectservice.com" style={{ color: 'var(--primary)', fontWeight: 700 }}>contact@comconnectservice.com</a>
        </p>
      </div>
    </div>
  );
}
