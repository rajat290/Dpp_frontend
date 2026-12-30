'use client';

import { FormEvent, useEffect, useState } from 'react';

type Invitation = { id: string; email: string; status: string; expiresAt: string; acceptedAt?: string | null };
export function SupplierInvitationControl({ workspaceId, supplierId, supplierName }: { workspaceId: string; supplierId: string; supplierName: string }) {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  useEffect(() => {
    let active = true;
    fetch(`/api/workspaces/${workspaceId}/suppliers/${supplierId}/invitations`, { cache: 'no-store' })
      .then(async response => { const result = await response.json().catch(() => ({})); if (!response.ok) throw new Error(result?.error?.message || 'Invitation history could not be loaded.'); return result; })
      .then(result => { if (active) setInvitations(Array.isArray(result.items) ? result.items : []); })
      .catch(cause => { if (active) setError(cause instanceof Error ? cause.message : 'Invitation history could not be loaded.'); });
    return () => { active = false; };
  }, [workspaceId, supplierId]);
  async function invite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(''); setToken('');
    const invitedEmail = email;
    try {
      const response = await fetch(`/api/workspaces/${workspaceId}/suppliers/${supplierId}/invitations`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message || 'The invitation could not be created.');
      setToken(result.invitationToken); setExpiresAt(result.expiresAt); setEmail('');
      setInvitations(current => [{ id: result.invitationId, email: invitedEmail, status: 'pending', expiresAt: result.expiresAt }, ...current]);
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Something went wrong.'); }
    finally { setBusy(false); }
  }
  async function revoke(invitationId: string) {
    setBusy(true); setError('');
    try {
      const response = await fetch(`/api/workspaces/${workspaceId}/suppliers/${supplierId}/invitations/${invitationId}/revoke`, { method: 'POST' });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message || 'The invitation could not be revoked.');
      setInvitations(current => current.map(item => item.id === invitationId ? { ...item, status: 'revoked' } : item));
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Something went wrong.'); }
    finally { setBusy(false); }
  }
  const invitationUrl = token ? `/supplier/accept?workspaceId=${encodeURIComponent(workspaceId)}&token=${encodeURIComponent(token)}` : '';
  return <div className="supplier-invite-control"><form onSubmit={invite}><label>Invite supplier contact<input type="email" required value={email} onChange={event => setEmail(event.target.value)} placeholder="contact@supplier.com"/></label><button disabled={busy}>{busy ? 'Working…' : 'Create invitation'}</button></form>{error ? <p className="record-error" role="alert">{error}</p> : null}{token ? <div className="supplier-invite-result"><strong>One-time invitation created for {supplierName}</strong><p>Share this link with the invited contact. It expires {new Date(expiresAt).toLocaleString()}. The recipient must register/sign in with the invited email address before accepting.</p><a href={invitationUrl}>Open invitation link</a><input readOnly value={typeof window === 'undefined' ? invitationUrl : window.location.origin + invitationUrl} aria-label="Supplier invitation link" onFocus={event => event.currentTarget.select()}/></div> : null}{invitations.length ? <div className="supplier-invitation-history"><strong>Invitation history</strong>{invitations.map(item => <div key={item.id}><span>{item.email}</span><small>{item.status.replaceAll('_', ' ')} · Expires {new Date(item.expiresAt).toLocaleDateString()}</small>{item.status === 'pending' ? <button type="button" disabled={busy} onClick={() => revoke(item.id)}>Revoke</button> : null}</div>)}</div> : null}</div>;
}
