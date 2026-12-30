import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSessionContext } from '@/lib/api/server';
import { SupplierInvitationAccept } from '@/components/portal/SupplierInvitationAccept';

export const metadata: Metadata = { title: 'Accept supplier invitation', robots: { index: false, follow: false }, referrer: 'no-referrer' };
export default async function SupplierAcceptPage({ searchParams }: { searchParams: Promise<{ workspaceId?: string; token?: string }> }) {
  const query = await searchParams;
  const session = await getSessionContext();
  if (!session) redirect('/sign-in');
  return <SupplierInvitationAccept workspaceId={query.workspaceId ?? ''} invitationToken={query.token ?? ''}/>;
}
