import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Lumyn Flow — Workflow automation and operations for teams'
export const dynamic = 'force-static'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'linear-gradient(135deg, #3b2fbf 0%, #1a1740 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', width: 56, height: 56, borderRadius: 16, background: 'white' }}>
            <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
              <path d="M18 20h28M18 32h20M18 44h28" stroke="#3b2fbf" strokeWidth="6" strokeLinecap="round" />
              <circle cx="46" cy="20" r="6" fill="#3b2fbf" />
              <circle cx="38" cy="32" r="6" fill="#3b2fbf" />
              <circle cx="46" cy="44" r="6" fill="#3b2fbf" />
            </svg>
          </div>
          <span style={{ fontSize: 32, fontWeight: 600 }}>Lumyn Flow</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <h1 style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, margin: 0 }}>
            Workflow automation and operations for teams
          </h1>
          <p style={{ fontSize: 34, color: '#d9d4ff', margin: 0 }}>
            Requests, approvals, tasks and customers in one workspace.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 24, fontSize: 24, color: '#c9c3ff' }}>
          <span>lumynflow.co.ke</span>
        </div>
      </div>
    ),
    { ...size },
  )
}
