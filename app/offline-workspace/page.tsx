/**
 * Backend-independent workspace walkthrough.
 *
 * This route intentionally reuses the clearly labelled, fictional workspace
 * preview. It does not create a session, call workspace APIs, or expose
 * authenticated customer data. The production /workspace route and its
 * authentication checks remain unchanged.
 */
import WorkspacePreviewPage from '../preview/workspace/page';

export default function OfflineWorkspacePage() {
  return <WorkspacePreviewPage />;
}
