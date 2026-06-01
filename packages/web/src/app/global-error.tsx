'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body style={{ margin: 0, background: '#0d0d0d', color: '#fff', fontFamily: 'sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', flexDirection: 'column', gap: '16px' }}>
        <div style={{ fontSize: '4rem' }}>⚠️</div>
        <h1 style={{ fontSize: '2rem', fontWeight: 900, margin: 0 }}>Ceva nu a mers</h1>
        <p style={{ color: '#ffffff80', margin: 0 }}>A apărut o eroare neașteptată.</p>
        <button
          onClick={reset}
          style={{ color: '#c5a05f', background: 'transparent', border: '1px solid #c5a05f66', padding: '8px 20px', borderRadius: '999px', cursor: 'pointer', fontSize: '0.9rem' }}
        >
          Încearcă din nou
        </button>
        <a href="/ro" style={{ color: '#c5a05f', textDecoration: 'none', fontSize: '0.9rem' }}>← Înapoi Acasă</a>
      </body>
    </html>
  );
}
