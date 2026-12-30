export default function WorkspaceLoading() {
  return <main aria-busy="true" aria-label="Loading workspace" style={{ padding: 'clamp(22px,4vw,48px)', fontFamily: 'Arial, sans-serif' }}>
    <div style={{ width: 150, height: 10, borderRadius: 8, background: 'var(--c-100)' }} />
    <div style={{ width: 260, height: 30, marginTop: 18, borderRadius: 6, background: 'var(--c-100)' }} />
    <div style={{ width: 'min(100%, 600px)', height: 72, marginTop: 18, borderRadius: 8, background: '#fff', border: '1px solid var(--c-100)' }} />
  </main>;
}
