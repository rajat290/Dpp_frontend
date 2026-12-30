import { getSessionContext, apiRequest } from '@/lib/api/server';
import { ApiError } from '@/lib/api/errors';
import { WorkspaceShell } from '@/components/workspace/WorkspaceShell';
import './workspace-shell.css';
import '@/components/workspace/integrations-workspace.css';
import './enterprise-shell.css';
import '@/components/workspace/workspace-overview.css';
import '@/components/workspace/core-records-workspace.css';
import '@/components/workspace/materials-workspace.css';
import '@/components/workspace/documents-workspace.css';
import '@/components/workspace/requests-workspace.css';
import '@/components/workspace/traceability-workspace.css';
import '@/components/workspace/passport-workspace.css';
import '@/components/workspace/reports-analytics-workspace.css';
import '@/components/workspace/product-detail-workspace.css';
import '@/components/ui/enterprise-primitives.css';
import './design-system-preview.css';
import '@/components/workspace/workspace-readability.css';

const navigation = [
  { href: 'overview', label: 'Overview', icon: 'overview', roles: ['client_admin', 'client_contributor', 'operations_admin'] },
  { href: 'products', label: 'Products', icon: 'products', roles: ['client_admin', 'client_contributor', 'operations_admin'] },
  { href: 'suppliers', label: 'Suppliers', icon: 'suppliers', roles: ['client_admin', 'client_contributor', 'operations_admin'] },
  { href: 'materials', label: 'Materials', icon: 'materials', roles: ['client_admin', 'client_contributor', 'operations_admin'] },
  { href: 'documents', label: 'Documents & evidence', icon: 'documents', roles: ['client_admin', 'client_contributor', 'operations_admin'] },
  { href: 'requests', label: 'Supplier requests', icon: 'requests', roles: ['client_admin', 'client_contributor', 'operations_admin'] },
  { href: 'traceability', label: 'Traceability', icon: 'traceability', roles: ['client_admin', 'client_contributor', 'operations_admin'] },
  { href: 'passports', label: 'Product passports', icon: 'passports', roles: ['client_admin', 'client_contributor', 'operations_admin'] },
  { href: 'reports', label: 'Reports', icon: 'reports', roles: ['client_admin', 'operations_admin'] },
  { href: 'integrations', label: 'Integrations', icon: 'integrations', roles: ['client_admin', 'operations_admin'] },
  { href: 'settings', label: 'Workspace settings', icon: 'settings', roles: ['client_admin', 'operations_admin'] },
  { href: 'security', label: 'Account security', icon: 'security', roles: ['client_admin', 'client_contributor', 'operations_admin'] },
  { href: 'design-system', label: 'Design system', icon: 'settings', roles: ['client_admin', 'operations_admin'] },
] as const;

export default async function WorkspaceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  let session;
  try {
    session = await getSessionContext();
  } catch (error) {
    if (error instanceof ApiError && error.status >= 500) {
      return <main className="workspace-unavailable"><h1>Workspace temporarily unavailable</h1><p>The platform API could not be reached. Your session has not been changed. Please try again shortly.</p></main>;
    }
    throw error;
  }

  if (!session) return <main className="workspace-unavailable"><h1>Workspace access unavailable</h1><p>The staging workspace session could not be established. Please retry in a moment.</p></main>;

  const activeWorkspace = session.workspaces[0];
  const isPlatformAdmin = session.user.platformRole === 'super_admin';
  const activeRole = activeWorkspace?.role;
  let enabledModules: Set<string> | null = null;
  if (activeWorkspace?.id) {
    try {
      const entitlements = await apiRequest<{ modules: Array<{ key: string; enabled: boolean }> }>(
        `/workspaces/${activeWorkspace.id}/modules`,
      );
      enabledModules = new Set(entitlements.modules.filter((module) => module.enabled).map((module) => module.key));
    } catch {
      // Preserve the existing role-filtered navigation if the entitlement endpoint
      // is temporarily unavailable; the server-side section check remains authoritative.
    }
  }
  const visibleNavigation = navigation.filter((item) => {
    const roleAllowed = item.href === 'security' || isPlatformAdmin ||
      (activeRole !== undefined && (item.roles as readonly string[]).includes(activeRole));
    return roleAllowed && (!enabledModules || item.href === 'security' ||
      item.href === 'design-system' || enabledModules.has(item.href));
  }).map(({ href, label, icon }) => ({ href, label, icon }));

  return <WorkspaceShell
    navigation={visibleNavigation}
    workspaceName={activeWorkspace?.displayName || 'Onboarding'}
    workspaceRole={activeWorkspace?.role || 'pending_setup'}
    userName={session.user.displayName || ''}
    userEmail={session.user.email}
  >
    {session.workspaces.length === 0
      ? <div className="workspace-empty"><span>ACCOUNT READY</span><h1>Your workspace is not set up yet.</h1><p>Your account is authenticated, but it is not currently a member of a customer workspace. A workspace administrator can invite you, or the onboarding flow can create one.</p></div>
      : children}
  </WorkspaceShell>;
}
