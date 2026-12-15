'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center' }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 600 }}>Lumyn Flow unavailable</h1>
            <p style={{ color: '#555', marginTop: 8 }}>
              A critical error occurred. Please reload the page.
            </p>
            {error.digest && (
              <p style={{ color: '#888', fontFamily: 'monospace', fontSize: 12, marginTop: 12 }}>
                {error.digest}
              </p>
            )}
            <button onClick={() => reset()} style={{ marginTop: 16, padding: '8px 14px', borderRadius: 8, border: '1px solid #ccc', cursor: 'pointer' }}>
              Reload
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
