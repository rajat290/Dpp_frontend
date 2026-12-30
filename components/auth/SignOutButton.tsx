'use client';

import { useState } from 'react';

export function SignOutButton() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function signOut() {
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/session', { method: 'DELETE', credentials: 'same-origin' });
      if (!response.ok) throw new Error('Could not end the session. Please try again.');
      window.location.assign('/sign-in');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Sign-out failed.');
      setBusy(false);
    }
  }

  return <div className="session-signout">
    <button type="button" onClick={signOut} disabled={busy}>{busy ? 'Signing out…' : 'Sign out'}</button>
    {error ? <span role="alert">{error}</span> : null}
  </div>;
}
