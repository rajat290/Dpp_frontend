# Code-side implementation milestones

**Repository:** `rajat290/DPP---Supply-Chain`  
**Working branch:** `feature-/first-customer-demo`  
**Protected from this work:** `main`  
**Scope boundary:** finish and verify application code before preview hosting, deployment, or infrastructure setup.

This plan consolidates the agreed initial platform scope. It is not a commitment to build the wider 18-service roadmap in the first release.

## Existing foundation found during repository review

- Next.js marketing site and product UI prototypes.
- NestJS API and PostgreSQL schema with migrations 0001–0008.
- API foundations for workspaces, members/invitations, suppliers, products, materials, documents, data requests, traceability links, passport versions/approval/publication, identifiers/QR assets, public passport resolution, and operational reports.
- Customer/admin workspace screens, supplier portal preview, and public passport UI.
- The customer demo, admin preview and supplier preview contain clearly labelled illustrative data and demo-only actions.
- The authenticated `/workspace/*` route now has a separate server-rendered shell and does not render those demo fixtures.
- The public passport route already calls the API resolver; the authenticated workspace shell retrieves the current user and workspace list from the API.
- Repository notes identify missing provider integrations and automated acceptance tests. No production email or object-storage provider is configured.

## Milestone 1 — Customer-facing product demo

**Status:** UI exists; completion is not verified.

Scope:
- Product overview and record.
- Supplier/material relationships.
- Documents and evidence presentation.
- Supplier data-request presentation.
- Public passport preview and clear demo/disclaimer states.

Acceptance:
- Routes and interactions render without runtime/build errors.
- Demo data is clearly labelled and cannot be mistaken for verified customer data.
- No compliance/certification guarantee is implied.

## Milestone 2 — Application foundation and API client

**Status: COMPLETE — code-side Milestone 2 (3 Dec 2026).** First-party authentication, account-security UI, server-only API client, authenticated workspace shell and the acceptance checks below are implemented. The final GitHub Actions run passed on commit `05766c04cf1a3aa5d8cdf146abea99afd63bb2b0`: Next.js production build, all nine PostgreSQL migrations, NestJS TypeScript build, backend unit tests and PostgreSQL authentication integration tests. No code-side Milestone 2 item remains open. Provider setup and production operations are tracked separately below and do not block this code milestone.

Implemented:
- Server-only typed API client with bearer-token forwarding, no-store requests and typed API errors.
- First-party registration and login endpoints in NestJS; no hosted identity provider required.
- Password hashing with Node.js scrypt; raw passwords are never persisted.
- Opaque random session tokens; only SHA-256 token hashes are stored in PostgreSQL.
- Mandatory email verification before first sign-in; registration does not issue a session.
- Single-use, 30-minute verification and password-reset tokens stored only as hashes.
- Provider-independent authenticated HTTP email-delivery adapter; development-only terminal delivery fallback; production fails fast without HTTPS email configuration.
- Password-reset request and completion; reset revokes all active sessions.
- Authenticated password-change flow; change revokes all sessions.
- Active-session listing and per-session revocation.
- Ten-failure, 15-minute credential lockout.
- Separate rate limits for login, registration, verification and password recovery.
- Next.js same-origin routes and HTTP-only session cookie; no browser local/session storage for credentials.
- Exact request-origin matching on state-changing browser auth routes.
- One-time action tokens are removed from the visible address bar; verification/reset pages use a no-referrer policy.
- Sign-in, sign-up, email verification, forgot-password and reset-password pages.
- Account security page for password change and active-session review; remains accessible before workspace assignment.
- Auth guard resolves native sessions to database-backed principals.
- Authentication lookup queries establish `app.user_id` before reading RLS-protected `app_users`.
- Migration `db/migrations/0009_native_auth.sql` adds credentials, sessions and one-time action tokens.
- Backend unit tests cover password hash format, correct/wrong password verification and malformed hash rejection.
- PostgreSQL integration coverage includes registration, mandatory verification, concurrent one-time verification, session expiry, suspended-account rejection, credential lockout, password reset/change and session revocation.
- Cloud CI runs Next.js build, NestJS build, database migrations, backend unit tests and PostgreSQL integration tests.

Separate production-readiness work (not open Milestone 2 code items):
- Configure an HTTPS email-delivery provider and exercise real delivery, retry behaviour, monitoring and token handling before production launch.
- Add dedicated cross-tenant/RLS authorization tests in Milestone 8.
- Configure shared rate-limit storage and trusted-proxy/IP handling before horizontal scaling.
- Complete the broader security and production-configuration review before launch.

Scope:
- Typed API client, shared request/error handling, environment configuration and server/client boundary.
- First-party authentication, secure sessions and authenticated application shell.
- Role-aware navigation and API-backed current-user/workspace context.
- Loading, empty, error, forbidden and retry states.
- Keep development authentication isolated from production.

Acceptance:
- No production workspace screen silently falls back to fabricated records.
- API errors and unauthenticated states are explicit.
- Demo mode remains isolated from real customer mode.
- Passwords and session secrets are never stored in browser storage or plaintext database fields.
- Workspace access is enforced by the API from active memberships/assignments.
- Builds, automated tests and PostgreSQL integration checks pass before production acceptance.
- Email verification and account recovery are implemented and exercised before production launch.

## Milestone 3 — Customer workspace and core records

**Status: COMPLETE — code-side Milestone 3 (3 Dec 2026).** The implementation and PostgreSQL integration coverage passed GitHub Actions on commit `d79a0facd8e0173a5466694f0df1ce553a73617b`, run [47170840970](https://github.com/rajat290/DPP---Supply-Chain/actions/runs/47170840970). The run completed successfully, including Next.js production build, all database migrations, NestJS build, backend unit tests and PostgreSQL integration tests.

Implemented:
- Authenticated customer workspace onboarding, including migration `0010_customer_workspace_provisioning.sql`. Verified active customers can provision their own workspace and receive `client_admin` membership; this does not grant platform-admin privileges.
- Live workspace overview metrics and recent audit activity from persisted workspace records.
- Workspace/company profile editing and workspace member listing.
- Product list, create, read, update and archive flows, plus product detail loading.
- Material list, create, read and update/review-state flows.
- Supplier list, create, read and update/relationship-status flows.
- Product-to-material composition links and component-to-supplier relationship creation.
- Search and bounded pagination for product, supplier and material lists.
- Same-origin Next.js BFF routes forward the HTTP-only session to the API; browser code never receives the session token.
- API membership and role checks remain the authorization boundary; a browser-supplied workspace ID is not treated as authorization.
- PostgreSQL integration tests exercise workspace provisioning, workspace listing/profile, product/material/supplier creation and updates, composition and supplier links, search/list queries, and rejection of cross-tenant access.

Verification:
- GitHub Actions run [47170840970](https://github.com/rajat290/DPP---Supply-Chain/actions/runs/47170840970) completed with **success** for commit `d79a0facd8e0173a5466694f0df1ce553a73617b`.
- Next.js production build: passed.
- Database migrations: passed.
- NestJS API build: passed.
- Backend unit and PostgreSQL integration tests: passed.
- Manual browser/device UX review was not performed in this CI run and remains part of later end-to-end acceptance.

Scope:
- Workspace/company profile and member views.
- Supplier CRUD and supplier relationship views.
- Product and material CRUD, composition and supplier links.
- Search/filter/pagination where supported by the API.
- Provenance and review-state display.

Acceptance:
- Create/read/update flows persist through the API and are covered by PostgreSQL integration tests.
- Tenant scope is enforced by the API; the UI never treats a client-supplied workspace ID as authorization.
- Validation and permission errors are returned by the API and surfaced through the connected workspace flows.

## Milestone 4 — Supplier onboarding and data collection

**Status: COMPLETE — code-side Milestone 4 (3 Dec 2026).** Supplier invitations, authenticated supplier access, supplier profile self-service, request publication, structured submissions, requested evidence uploads, clarification/review and submission history are implemented. GitHub Actions run [47176710043](https://github.com/rajat290/DPP---Supply-Chain/actions/runs/47176710043) passed on commit `177ae0887d3a0a172aaa9fccd85b96a2ba8f7dea`: Next.js production build, all database migrations, NestJS build, backend unit tests and PostgreSQL integration tests. No code-side Milestone 4 item remains open.

Implemented:
- Customer workspace users can create supplier invitations for a supplier relationship. A random one-time invitation token is stored only as a SHA-256 hash and returned once for manual sharing.
- Supplier invitation acceptance requires an authenticated, verified account whose email matches the invitation; accepted users receive a supplier membership, not a customer workspace membership or customer role.
- Customer invitation history shows pending, accepted, expired and revoked states; workspace administrators can revoke pending invitations.
- Supplier membership discovery and supplier portal access are scoped to the supplier's own active relationships.
- Replaced the fictional supplier portal route with an authenticated supplier workspace showing live assigned requests and status.
- Suppliers can view and update their own relationship profile fields; updates are restricted to active supplier memberships and audited.
- Customer request creation supports supplier assignment, instructions, requested fields, required document types and deadlines.
- Customer users can publish/send a request to an accepted supplier member, inspect submissions and attached evidence, and accept, request clarification or close a submitted request with review notes.
- Suppliers can submit structured answers, review prior submissions and see customer review decisions/notes.
- Suppliers can attach requested PDF, PNG, JPEG or WebP evidence to a request. The API enforces requested document types and refuses submission until required evidence is attached.
- Added same-origin BFF handling for multipart uploads; browser code never receives the session token.
- Added PostgreSQL integration coverage for invitation acceptance/revocation/history, supplier membership and profile isolation, assigned request visibility, structured submission, customer review, required-document validation and evidence upload.
- Invitation acceptance pages use a no-referrer policy. Invitation email delivery remains manual until an outbound email provider is configured.

Verification:
- GitHub Actions run [47176710043](https://github.com/rajat290/DPP---Supply-Chain/actions/runs/47176710043) completed successfully for commit `177ae0887d3a0a172aaa9fccd85b96a2ba8f7dea`.
- Next.js production build: passed.
- Database migrations: passed.
- NestJS API build: passed.
- Backend unit and PostgreSQL integration tests: passed.
- Manual browser/device review has not yet been performed; this remains part of the broader Milestone 8 end-to-end acceptance review.
- Outbound invitation email delivery requires provider configuration and remains an external-provider task, not a blocker for the code-side milestone.

Scope:
- Supplier invitation and acceptance screens.
- Supplier-only portal identity and assigned-request list/detail.
- Request creation, publication, supplier response, evidence attachment, clarification and review.
- Submission history and status transitions.

Acceptance:
- A supplier can access only its own relationship and assigned requests.
- Customer users can review and accept/request clarification/close submissions.
- Invitation and submission states reflect persisted API results.

## Milestone 5 — Documents and evidence

**Status: COMPLETE — code-side Milestone 5 (4 Dec 2026).** The workspace document library, file versioning, metadata editing, expiry visibility, review history, evidence relationships and authenticated private downloads are implemented. GitHub Actions run [47179568782](https://github.com/rajat290/DPP---Supply-Chain/actions/runs/47179568782) passed on commit `d35e94cfcaa2f5e0f15a9ade66e0f7778a521a57`: Next.js production build, all database migrations, NestJS build, backend unit tests and PostgreSQL integration tests.

Implemented:
- Workspace document library with paginated search across document name, type, issuer and reference.
- Document metadata creation and editing: document name/type, issuer, reference number, issue date, expiry date, visibility and evidence purpose.
- Evidence can be linked to a supplier, product, material or product-component record; request-submitted evidence retains its data-request relationship.
- Private file upload supports PDF, PNG, JPEG and WebP; content is checked by file signature, not trusted from the client MIME header, and limited to 20 MB.
- Every upload creates an immutable, numbered document version with SHA-256 checksum, detected media type, byte size and uploader/timestamp metadata.
- Replacing a file creates a new version; previous version records and review history remain immutable. A new version resets the current document review state so an older approval cannot silently carry forward.
- Authenticated document download returns only the latest version and enforces workspace membership, visibility and path validation. No storage path or public file URL is exposed to the browser.
- Review decisions (under review, accepted, rejected, expired or superseded) are persisted with purpose, notes, reviewer and timestamp in a separate immutable-by-permission history table; every review is audited.
- Acceptance requires an uploaded file and rejects evidence whose expiry date is already past.
- Expiry state is calculated for the library as no expiry, valid, expiring soon (within 30 days) or expired.
- Added same-origin BFF handling that preserves multipart form data and streams authenticated private downloads without exposing the session token.
- Added PostgreSQL integration coverage for document creation, metadata update, supplier linkage, upload, version history, approval history, private download and cross-tenant denial.
- Added migration `0011_document_review_history.sql` with tenant RLS, runtime grants and indexes for review history and evidence lookups.

Verification:
- GitHub Actions run [47179568782](https://github.com/rajat290/DPP---Supply-Chain/actions/runs/47179568782) completed with **success** for commit `d35e94cfcaa2f5e0f15a9ade66e0f7778a521a57`.
- Next.js production build: passed.
- Database migrations (0001–0011): passed on a fresh CI database.
- NestJS API TypeScript build: passed.
- Backend unit tests and PostgreSQL integration tests: passed.
- Manual browser/mobile review remains part of Milestone 8 end-to-end acceptance.
- Durable production object storage, malware scanning and backup/retention policies require external infrastructure configuration and are not claimed as production-ready here.

Acceptance:
- Uploaded files remain private and require an authenticated, authorized workspace request to download.
- Replaced files retain immutable version records and checksums.
- New versions invalidate the prior current approval state.
- Evidence links are constrained to records in the same workspace.
- Public passport routes do not expose private object keys or unrestricted document downloads.

## Milestone 6 — Traceability, passport and identifiers

**Status: COMPLETE — code-side Milestone 6 (4 Dec 2026).** Traceability, evidence-backed relationships, passport versioning and approval, publication/withdrawal, identifiers and QR resolution are implemented. GitHub Actions run [47249632961](https://github.com/rajat290/DPP---Supply-Chain/actions/runs/47249632961) passed on commit `5890118f64c475b89a4f654a6eb8a18611211240`: Next.js production build, all database migrations, NestJS API build, backend unit tests and PostgreSQL integration tests. No code-side Milestone 6 item remains open.

Implemented:
- Customer traceability workspace connects products, materials and supplier relationships and records relationship type, production stage, source, review state and optional accepted evidence.
- Traceability listing returns linked evidence metadata alongside product/material/supplier names.
- Evidence-supported links require an accepted, reviewed document; the UI distinguishes customer review from independent verification.
- Passport workspace supports creating a product passport, selecting allowlisted public fields, creating immutable draft versions, inspecting the exact public snapshot, approving, publishing and unpublishing versions.
- Added authenticated passport detail retrieval with version history and identifier history.
- Public snapshots use a constrained material-field projection and include an explicit source/verification disclaimer; internal review metadata is not copied as a raw field.
- Publication is restricted to the latest passport version and requires its approval.
- Product and batch identifiers can be issued for a currently published passport. QR SVG downloads are streamed through the authenticated same-origin BFF; public token resolution continues through the deliberately limited public resolver projection.
- Active identifiers are moved to the newly published version; unpublishing disables their public resolver entries.
- Added migration `0012_passport_version_lifecycle.sql`: passport snapshot identity/content remain immutable, while approval, publication and withdrawal metadata can make only guarded one-way transitions. This corrects the earlier all-column immutability trigger, which otherwise blocked the lifecycle operations.
- Added integration coverage for evidence-backed traceability, tenant isolation, passport version creation, approval, publication, public resolution, QR generation/download and unpublishing.

Verification:
- GitHub Actions run [47249632961](https://github.com/rajat290/DPP---Supply-Chain/actions/runs/47249632961) completed with **success** for commit `5890118f64c475b89a4f654a6eb8a18611211240`.
- Next.js production build: passed.
- Database migrations (0001–0012): passed.
- NestJS API TypeScript build: passed.
- Backend unit tests and PostgreSQL integration tests: passed.
- Manual browser/mobile review of traceability and passport workflows remains pending and is included in Milestone 8.
- Production QR/object storage durability remains an external infrastructure concern; QR SVGs currently use private local filesystem storage.
- Public passport URLs require the correct `PUBLIC_PASSPORT_BASE_URL` configuration before real customer QR labels are printed; production identifier issuance now fails closed unless this value is HTTPS.

## Milestone 7 — Admin operations and reporting

**Status: COMPLETE — code-side Milestone 7 (4 Dec 2026).** The authenticated, assignment-scoped internal operations area, live operational metrics, persisted-state queue, CSV reporting and super-admin-only assignment management are implemented. GitHub Actions run [47255961170](https://github.com/rajat290/DPP---Supply-Chain/actions/runs/47255961170) passed on commit `220a37d9b47efc7da53a3c428b6ee3f30fb45fe4`: Next.js production build, all database migrations, NestJS API build, backend unit tests and PostgreSQL integration tests. No code-side Milestone 7 item remains open.

Implemented:
- Internal admin pages for platform overview, client workspaces, operations queue, activity/audit, operational reports and internal assignments.
- Server-side role gate for `super_admin` and `operations_admin`; customer accounts cannot enter the internal operations area.
- Operations API lists only workspaces with an active assignment to the authenticated internal user. Per-workspace metrics and activity are queried under that workspace context.
- Dashboard totals for active products, suppliers, materials, documents, open requests, documents expiring within 90 days, published/draft passports and traceability gaps.
- Visible metric definitions; operational indicators are explicitly not compliance, certification, safety or sustainability scores.
- Assigned-work queue is derived from real open request, expiring-document, traceability-gap and draft-passport counts; no fabricated task records or local-only completion actions.
- Recent audit activity is aggregated only from assigned workspaces.
- CSV report export contains only assigned-workspace operational metrics.
- Super-admin-only assignment options, assignment creation by existing internal operator email, assignment listing and revocation.
- Assignment creation/revocation runs through narrowly scoped database SECURITY DEFINER functions and writes immutable audit events. Runtime API role cannot change platform roles.
- Added migration `0013_internal_operations_admin.sql`; runtime `dpp_app` remains subject to row-level security, while the migration-owner functions are narrowly scoped to assignment administration.
- Added PostgreSQL integration coverage for assigned-workspace visibility, denied unassigned access, super-admin assignment controls, assignment revocation and audit-event persistence.

Acceptance:
- Internal users see only actively assigned workspaces and their activity.
- Only super administrators can assign/revoke internal workspace access.
- Assignment changes are audited against the affected workspace.
- Every dashboard metric has a visible operational definition and is not presented as a compliance score.
- No admin action is a fake local-only success.
- CI must pass build, migrations, backend unit tests and PostgreSQL integration tests before Milestone 7 is marked complete.

## Milestone 8 — Code quality and acceptance verification

**Status: COMPLETE — code-side automated acceptance (4 Dec 2026).** GitHub Actions run [47258025148](https://github.com/rajat290/DPP---Supply-Chain/actions/runs/47258025148) passed on commit `09e5c9ef477c988ab904cd2a44283c317d528fa0`. All configured build, dependency-audit, frontend smoke, migration and backend integration checks passed. Manual browser/device visual review was not performed and remains a separate pre-launch UX check.

Implemented and verified:
- Backend unit and PostgreSQL integration coverage for native authentication lifecycle, tenant isolation, supplier requests/submissions/evidence, document access/review, passport lifecycle, public snapshot allowlisting and internal admin operations.
- Added explicit contributor-role authorization tests: contributors can read permitted workspace records but cannot create products or edit workspace settings.
- Added a database catalog assertion that all 27 tenant-scoped tables have row-level security enabled.
- Frontend smoke checks cover sign-in and sign-up rendering, form labels, unauthenticated session responses, redirecting unauthenticated workspace access to sign-in, invalid public passport identifiers, and production response security headers.
- Malformed public passport identifiers now show an unavailable state rather than falling back to illustrative demo passport content.
- Added baseline response headers: Referrer-Policy, X-Content-Type-Options, X-Frame-Options, Permissions-Policy, Cross-Origin-Opener-Policy and production HSTS.
- Added global visible keyboard-focus styling and reduced-motion support; responsive breakpoints were reviewed in the existing workspace, admin, portal and global stylesheets.
- Fixed CSV formula-leading cell neutralization and preserved truly empty CSV values.
- Serialized document-detail database reads on a single PostgreSQL PoolClient; CI no longer emits the concurrent-query deprecation warning.
- Added web and API `npm audit --audit-level=high` checks. The web dependency audit found a vulnerable nested PostCSS version; the Next.js dependency is now safely overridden to patched PostCSS `8.5.34`, without a major Next.js upgrade. Both web and API audits passed.
- CI verifies a clean migration, a second idempotent migration run, and an upgrade from schema version 12 to 13.

Verification — run [47258025148](https://github.com/rajat290/DPP---Supply-Chain/actions/runs/47258025148):
- Web dependency audit: passed.
- Next.js production build: passed.
- Frontend route, unauthenticated-state and security-header smoke tests: passed.
- API dependency audit: passed.
- Fresh database migrations: passed.
- Migration rerun/idempotence: passed.
- Upgrade from schema version 12: passed.
- NestJS API build: passed.
- Backend unit and PostgreSQL integration tests: passed.
- No manual browser/device test is claimed.

Remaining pre-launch work is outside this code-side milestone: manual browser/device UX review, provider configuration (email delivery, production object storage, malware scanning, backups and monitoring), shared rate-limit storage and trusted-proxy/IP configuration before horizontal scaling.

## External-provider boundary

The platform does not require a hosted identity provider for username/password authentication; identity, password verification and session management are first-party application code. Outbound email delivery, production object storage, malware scanning, background jobs, backups and monitoring still require infrastructure or provider configuration. These are tracked separately from code completion and deployment. Development-only authentication must never be enabled in production.

## Working rules

1. Make changes only on `feature-/first-customer-demo`; do not modify or merge into `main`.
2. Inspect existing implementation before replacing it.
3. Commit coherent milestone-sized changes.
4. After each milestone, report changed files, commit SHA, tests actually run, and known gaps.
5. Do not begin preview, deployment, hosting or domain configuration until the code-side acceptance criteria above are met or explicitly documented as provider-dependent.
