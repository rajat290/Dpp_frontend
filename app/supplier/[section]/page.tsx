import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { apiRequest, getSessionContext } from '@/lib/api/server';
import { ConnectedSupplierPortal } from '@/components/portal/ConnectedSupplierPortal';

export const metadata: Metadata = { title: 'Supplier workspace', robots: { index: false, follow: false } };

type SupplierWorkspace = { workspaceId: string; supplierRelationshipId: string; supplierName: string; customerName: string };
type SupplierRequest = {
  id: string;
  title: string;
  instructions?: string | null;
  requestedFields: string[];
  requestedDocumentTypes: string[];
  deadline?: string | null;
  status: string;
  supplierName: string;
  uploadedDocuments?: Array<{ id: string; name: string; documentType: string }>;
};
type SupplierProfile = {
  displayName?: string;
  supplierType?: string;
  category?: string;
  contactName?: string;
  businessEmail?: string;
  phone?: string;
  manufacturingCapabilities?: string;
};

export default async function SupplierSectionPage({ params, searchParams }: { params: Promise<{ section: string }>; searchParams: Promise<{ workspaceId?: string }> }) {
  const { section } = await params;
  const query = await searchParams;
  if (!['overview', 'requests'].includes(section)) redirect('/supplier/requests');
  const session = await getSessionContext();
  if (!session) redirect('/sign-in');

  let workspaces: SupplierWorkspace[] = [];
  try {
    workspaces = (await apiRequest<{ items: SupplierWorkspace[] }>('/supplier/workspaces')).items;
  } catch {
    return <main className="workspace-section"><h1>Supplier portal unavailable</h1><p>We could not load your supplier memberships. Please try again.</p></main>;
  }

  const workspace = workspaces.find(item => item.workspaceId === query.workspaceId) ?? workspaces[0];
  if (!workspace) return <main className="workspace-section"><span className="workspace-eyebrow">SUPPLIER ONBOARDING</span><h1>No supplier workspace yet</h1><p>Ask your customer to invite the email address you use to sign in. Open the invitation link after signing in to join their supplier portal.</p></main>;

  const [requestPage, profile] = await Promise.all([
    apiRequest<{ items: SupplierRequest[] }>(`/workspaces/${workspace.workspaceId}/supplier/requests`),
    apiRequest<SupplierProfile>(`/workspaces/${workspace.workspaceId}/supplier/relationships/${workspace.supplierRelationshipId}/profile`),
  ]);
  return <ConnectedSupplierPortal workspace={workspace} workspaces={workspaces} requests={requestPage.items} profile={profile}/>;
}
