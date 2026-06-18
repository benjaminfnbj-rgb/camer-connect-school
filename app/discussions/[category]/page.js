'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../lib/supabase';

const CATEGORIES = {
  'pensee-intellectuelle': { label: '🧠 Pensée Intellectuelle', desc: 'Discussions pédagogiques entre étudiants et professionnels' },
  'materiel-scolaire': { label: '✏️ Matériel Scolaire', desc: 'Questions sur les fournitures, livres et équipements scolaires' },
};

const CATEGORY_MAP = {
  'pensee-intellectuelle': 'education_intellectuelle',
  'materiel-scolaire': 'materiel_scolaire',
};

export default function DiscussionPage({ params }) {
  const categorySlug = params.category;
  const category = CATEGORIES[categorySlug];
  const supabaseCategory = CATEGORY_MAP[categorySlug];

  const router = useRouter();
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [messageInput, setMessageInput] = useState('');

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/connexion'); return; }
      setUser(user);

      // Charger les messages
      const { data } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('category', supabaseCategory)
        .order('created_at', { ascending: true })
        .limit(50);

      setMessages(data || []);
      setLoading(false);

      // Subscribe aux nouveaux messages
      const sub = supabase
        .channel(`chat-${supabaseCategory}`)
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: `category=eq.${supabaseCategory}` },
          (payload) => {
            setMessages((prev) => [...prev, payload.new]);
          }
        )
        .subscribe();

      return () => { sub.unsubscribe(); };
    })();
  }, [router, supabaseCategory]);

  async function handleSendMessage(e) {
    e.preventDefault();
    if (!messageInput.trim() || !user) return;

    setSending(true);
    const { error } = await supabase.from('chat_messages').insert([{
      category: supabaseCategory,
      user_id: user.id,
      user_name: user.email,
      message: messageInput.trim(),
    }]);

    if (!error) {
      setMessageInput('');
    }
    setSending(false);
  }

  if (!category) return <div>Page non trouvée</div>;
  if (loading) return <div className="auth-wrap"><p>Chargement…</p></div>;

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '0 18px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '20px 0', borderBottom: '1px solid var(--ligne)' }}>
        <h1 style={{ fontSize: 22, fontWeight: 900, marginBottom: 4 }}>{category.label}</h1>
        <p style={{ fontSize: 14, color: 'var(--gris)' }}>{category.desc}</p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {messages.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--gris)', padding: '40px 20px' }}>
            Aucun message pour le moment. Soyez le premier à lancer la conversation ! 🚀
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                background: msg.user_id === user?.id ? 'var(--vert-clair)' : '#fff',
                border: '1px solid var(--ligne)',
                borderRadius: 'var(--radius)',
                padding: 14,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <b style={{ fontSize: 13 }}>{msg.user_name}</b>
                <span style={{ fontSize: 12, color: 'var(--gris)' }}>
                  {new Date(msg.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5 }}>{msg.message}</p>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSendMessage} style={{ padding: '16px 0', borderTop: '1px solid var(--ligne)', display: 'flex', gap: 8 }}>
        <input
          type="text"
          value={messageInput}
          onChange={(e) => setMessageInput(e.target.value)}
          placeholder="Écrivez votre message…"
          style={{
            flex: 1,
            border: '1.5px solid var(--ligne)',
            borderRadius: 'var(--radius)',
            padding: '12px',
            fontSize: 14,
            outlineColor: 'var(--vert)',
          }}
          disabled={sending}
        />
        <button
          type="submit"
          disabled={sending || !messageInput.trim()}
          style={{
            background: 'var(--vert)',
            color: '#fff',
            border: 0,
            borderRadius: 'var(--radius)',
            padding: '12px 18px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {sending ? '…' : 'Envoyer'}
        </button>
      </form>
    </div>
  );
}
