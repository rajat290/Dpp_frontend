'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

export function SupplierInvitationAccept({ workspaceId, invitationToken }: { workspaceId: string; invitationToken: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function accept(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const response = await fetch('/api/supplier-invitations/accept', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ workspaceId, invitationToken }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message || 'This invitation could not be accepted.');
      router.replace('/supplier/requests?workspaceId=' + encodeURIComponent(workspaceId));
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Something went wrong.'); }
    finally { setBusy(false); }
  }
  return <main className="workspace-section supplier-connected"><span className="workspace-eyebrow">SUPPLIER ONBOARDING</span><h1>Join your customer’s supplier workspace</h1><p>Accept this one-time invitation to access requests assigned to your supplier relationship.</p><form className="record-form" onSubmit={accept}><label>Workspace ID<input value={workspaceId} readOnly/></label><label>Invitation token<input value={invitationToken} readOnly/></label><button disabled={busy || !workspaceId || !invitationToken}>{busy ? 'Accepting…' : 'Accept invitation'}</button></form>{error ? <p className="record-error" role="alert">{error}</p> : null}</main>;
}
