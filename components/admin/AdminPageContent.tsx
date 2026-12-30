import { redirect } from 'next/navigation';
import { getSessionContext, apiRequest } from '@/lib/api/server';
import { ApiError } from '@/lib/api/errors';
import { AdminOperations } from '@/components/admin/AdminOperations';

export async function AdminPageContent({ section }: { section: string }) {
  const session = await getSessionContext();
  if (!session) redirect('/sign-in');
  if (session.user.platformRole !== 'super_admin' && session.user.platformRole !== 'operations_admin') {
    return <main className="admin-ops"><section className="admin-panel"><h1>Internal operations access required</h1><p>This area is available only to authorized internal operations accounts.</p><a href="/workspace">Return to customer workspace</a></section></main>;
  }
  try {
    const overview = await apiRequest<Record<string, unknown>>('/platform/admin/overview');
    let assignments: unknown[] = [];
    let assignmentOptions: unknown[] = [];
    if (session.user.platformRole === 'super_admin') {
      const [assignmentResult, optionResult] = await Promise.all([
        apiRequest<{ items: unknown[] }>('/platform/admin/assignments'),
        apiRequest<{ items: unknown[] }>('/platform/admin/assignment-options'),
      ]);
      assignments = assignmentResult.items;
      assignmentOptions = optionResult.items;
    }
    return <AdminOperations section={section} initialData={overview} assignments={assignments} assignmentOptions={assignmentOptions} canAssign={session.user.platformRole === 'super_admin'} userName={session.user.displayName || session.user.email}/>;
  } catch (error) {
    const message = error instanceof ApiError ? error.message : 'The operations workspace could not be loaded. Please retry.';
    return <main className="admin-ops"><section className="admin-panel"><h1>Could not load operations data</h1><p role="alert">{message}</p><a href="/admin">Retry</a></section></main>;
  }
}
