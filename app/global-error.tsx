'use client'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            textAlign: 'center',
            background: 'oklch(0.982 0.003 265)',
            color: 'oklch(0.19 0.03 268)',
          }}
        >
          <div style={{ maxWidth: 420 }}>
            <div
              aria-hidden
              style={{
                margin: '0 auto',
                width: 56,
                height: 56,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 16,
                background: 'linear-gradient(135deg, oklch(0.9 0.05 282), oklch(0.8 0.12 282))',
                fontSize: 24,
              }}
            >
              ⚠
            </div>
            <h1 style={{ marginTop: 16, fontSize: 20, fontWeight: 600 }}>Lumyn Flow unavailable</h1>
            <p style={{ marginTop: 8, fontSize: 14, lineHeight: 1.5, color: 'oklch(0.5 0.018 265)' }}>
              A critical error occurred. Please reload the page to try again.
            </p>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                marginTop: 20,
                padding: '9px 16px',
                borderRadius: 10,
                border: 'none',
                background: 'oklch(0.24 0.05 268)',
                color: 'white',
                fontSize: 14,
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Reload
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
