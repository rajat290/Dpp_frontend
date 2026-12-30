'use client';

export default function WorkspaceError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main style={{ maxWidth: 640, margin: '12vh auto', padding: 28, fontFamily: 'Arial, sans-serif', color: 'var(--c-900)' }}>
    <p style={{ color: 'var(--c-faint)', fontSize: 10, fontWeight: 700, letterSpacing: '.12em' }}>WORKSPACE ERROR</p>
    <h1 style={{ fontSize: 28 }}>We could not load this workspace.</h1>
    <p style={{ color: 'var(--c-subtle)', fontSize: 14, lineHeight: 1.7 }}>The request may have failed or your account may not have access to this section. Your data has not been changed. Try again, or sign in again if your session has expired.</p>
    <button onClick={() => reset()} style={{ padding: '10px 14px', border: 0, borderRadius: 5, background: 'var(--c-700)', color: '#fff', cursor: 'pointer' }}>Try again</button>
  </main>;
}
