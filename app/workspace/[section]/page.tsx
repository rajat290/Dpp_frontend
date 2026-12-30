import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getSessionContext, apiRequest } from '@/lib/api/server';
import { ApiError } from '@/lib/api/errors';
import { WorkspaceRecords } from '@/components/workspace/WorkspaceRecords';

export const metadata: Metadata = { title: 'Workspace', robots: { index: false, follow: false } };

const validSections = new Set(['overview','integrations','products','suppliers','materials','documents','requests','traceability','passports','reports','settings']);

export default async function WorkspaceSectionPage({ params, searchParams }: { params: Promise<{ section: string }>; searchParams: Promise<{ search?: string; offset?: string }> }) {
  const { section } = await params;
  const query = await searchParams;
  const search = (query.search ?? '').trim().slice(0, 120);
  const offset = Math.max(0, Math.min(100000, Number.parseInt(query.offset ?? '0', 10) || 0));
  const paging = new URLSearchParams({ limit: '50', offset: String(offset) });
  if (search) paging.set('search', search);
  if (!validSections.has(section)) notFound();

  const session = await getSessionContext();
  const workspaceId = session?.workspaces[0]?.id ?? null;
  if (!workspaceId) {
    return <WorkspaceRecords section={section} workspaceId={null} initialData={null}/>;
  }

  const entitlements = await apiRequest<{ modules: Array<{ key: string; enabled: boolean }> }>(
    `/workspaces/${workspaceId}/modules`,
  );
  if (!entitlements.modules.some((module) => module.key === section && module.enabled)) notFound();

  let initialData: unknown = null;
  try {
    if (section === 'overview') initialData = await apiRequest(`/workspaces/${workspaceId}/overview`);
    else if (section === 'products') {
      const [productPage, materials, suppliers] = await Promise.all([
        apiRequest<{ items: Array<{ id: string }>; nextCursor: string | null }>(`/workspaces/${workspaceId}/products?${paging.toString()}`),
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/materials?limit=100&offset=0`),
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/suppliers?limit=100&offset=0`),
      ]);
      const products = await Promise.all(productPage.items.map((product) => apiRequest(`/workspaces/${workspaceId}/products/${product.id}`)));
      initialData = { items: products, materials: materials.items, suppliers: suppliers.items, search, offset, nextCursor: productPage.nextCursor };
    } else if (section === 'suppliers' || section === 'materials') {
      initialData = { ...(await apiRequest(`/workspaces/${workspaceId}/${section}?${paging.toString()}`) as object), search, offset };
    } else if (section === 'documents') {
      const [documentPage, productPage, supplierPage, materialPage] = await Promise.all([
        apiRequest<{ items: unknown[]; nextCursor: string | null }>(`/workspaces/${workspaceId}/documents?${paging.toString()}`),
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/products?limit=100&offset=0`),
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/suppliers?limit=100&offset=0`),
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/materials?limit=100&offset=0`),
      ]);
      initialData = { items: documentPage.items, products: productPage.items, suppliers: supplierPage.items, materials: materialPage.items, search, offset, nextCursor: documentPage.nextCursor };
    } else if (section === 'requests') {
      const [requestPage, supplierPage] = await Promise.all([
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/requests`),
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/suppliers?limit=100&offset=0`),
      ]);
      initialData = { items: requestPage.items, suppliers: supplierPage.items };
    } else if (section === 'traceability') {
      const [links, productPage, materialPage, supplierPage, documentPage] = await Promise.all([
        apiRequest<{ items: Array<{ id: string }> }>(`/workspaces/${workspaceId}/traceability-links`),
        apiRequest<{ items: Array<{ id: string }> }>(`/workspaces/${workspaceId}/products?limit=50&offset=0`),
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/materials?limit=100&offset=0`),
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/suppliers?limit=100&offset=0`),
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/documents?limit=100&offset=0`),
      ]);
      const products = await Promise.all(productPage.items.map((product) => apiRequest(`/workspaces/${workspaceId}/products/${product.id}`)));
      initialData = { links: links.items, products, materials: materialPage.items, suppliers: supplierPage.items, documents: documentPage.items };
    } else if (section === 'passports') {
      const [passportPage, productPage, identifierPage] = await Promise.all([
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/passports`),
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/products?limit=100&offset=0`),
        apiRequest<{ items: unknown[] }>(`/workspaces/${workspaceId}/identifiers`),
      ]);
      initialData = { items: passportPage.items, products: productPage.items, identifiers: identifierPage.items };
    } else if (section === 'reports') {
      initialData = await apiRequest(`/workspaces/${workspaceId}/reports/analytics?days=90`);
    } else if (section === 'settings') {
      const [profile, members] = await Promise.all([
        apiRequest(`/workspaces/${workspaceId}`),
        apiRequest(`/workspaces/${workspaceId}/members`),
      ]);
      initialData = { profile, members: (members as { items?: unknown[] }).items ?? [] };
    }
  } catch (error) {
    if (error instanceof ApiError) {
      initialData = { loadError: error.message };
    } else {
      initialData = { loadError: 'The workspace data could not be loaded. Please retry.' };
    }
  }

  return <WorkspaceRecords section={section} workspaceId={workspaceId} initialData={initialData}/>;
}
