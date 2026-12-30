# FibraTrace — Vercel deployment architecture

**Target branch:** `feature-/first-customer-demo`  
**Status:** architecture prepared; no Vercel project, cloud resource, domain, database, or production deployment has been created.  
**Safety:** keep `main` untouched. Start with isolated staging resources and synthetic data only.

## 1. Decision

Deploy the existing application as **two Vercel projects from the same Git repository**:

1. **Web project** — repository root `/`, Next.js 15. Hosts public marketing pages, the customer UI, admin UI, supplier UI, public passport pages, and Next.js route handlers.
2. **API project** — repository root `/backend`, NestJS 11. Hosts the REST API under `/api/v1` on a separate API origin.

This is simpler to reason about than combining two independently built applications into one Vercel project. Both projects can track the same feature branch for staging. Do not connect either project to `main` for production until explicitly approved.

Vercel's current NestJS integration can deploy a NestJS application as a Vercel Function. The backend entrypoint in this repository is `backend/src/main.ts`, which matches Vercel's documented NestJS entrypoint convention. Validate the first staging build and HTTP behaviour before treating it as production-ready.

## 2. Proposed topology

```text
Browser
  |
  +-- https://<staging-web-domain> --------------------+
  |                                                    |
  |  Vercel project: fibra-web                         |
  |  Root: /                                           |
  |  Next.js 15                                        |
  |  - marketing pages / SEO                            |
  |  - customer, supplier and admin interfaces         |
  |  - public passport pages                           |
  |  - Next.js route handlers                          |
  |                                                    |
  +-- server-side API calls ---------------------------+
                                                       |
                         https://<staging-api-domain>  |
                         Vercel project: fibra-api     |
                         Root: /backend                |
                         NestJS 11, /api/v1            |
                                  |                    |
                                  +--> Managed Postgres
                                  |    (Neon or Supabase)
                                  |
                                  +--> Private object storage
                                  |    (S3-compatible or private Blob)
                                  |
                                  +--> HTTPS email provider/relay
```

The web and API can use separate Vercel projects while sharing the same Git repository and branch. Use separate staging and production environment variables and separate database credentials.

## 3. Repository-specific deployment settings

### Web project

| Setting | Value |
|---|---|
| Project name | `fibra-web-staging` |
| Git repository | `rajat290/DPP---Supply-Chain` |
| Production branch for staging project | `feature-/first-customer-demo` |
| Root Directory | `/` (repository root) |
| Framework | Next.js |
| Build command | `npm run build` |
| Install command | `npm install` |
| Output directory | Leave framework default |
| Node.js | 20.x or newer, matching local/CI runtime |

Do not enable static export. The web application uses Next.js route handlers and authenticated/server-rendered application routes; a normal Next.js deployment is the correct starting point.

Set server-only variables in the Vercel project:
- `NODE_ENV=production` (Vercel normally supplies this for production deployments)
- `NEXT_PUBLIC_SITE_URL=https://<staging-web-domain>`
- `APP_BASE_URL=https://<staging-web-domain>`
- `DPP_API_URL=https://<staging-api-domain>/api/v1` — only if confirmed as the variable consumed by the current web/API integration.
- `CONTACT_WEBHOOK_URL` only after an authenticated, trusted enquiry receiver is configured. The current contact route forwards without an authentication header; do not point it at an untrusted endpoint.

Never put database credentials, email bearer tokens, or private API secrets in a `NEXT_PUBLIC_*` variable.

### API project

| Setting | Value |
|---|---|
| Project name | `fibra-api-staging` |
| Git repository | `rajat290/DPP---Supply-Chain` |
| Production branch for staging project | `feature-/first-customer-demo` |
| Root Directory | `backend` |
| Framework | NestJS (Vercel detection) |
| Build command | Validate Vercel's NestJS auto-detection first; otherwise use the backend TypeScript build |
| Output directory | Framework default |
| Entry point | `src/main.ts` |

The backend package currently has `build: tsc -p tsconfig.json`. Vercel's NestJS detection should be tested from the `backend` root. Do not add a speculative `vercel.json` or custom function wrapper before the first deployment proves it is needed.

Set API-only variables:
- `NODE_ENV=production`
- `DATABASE_URL=<TLS PostgreSQL URL for least-privilege runtime role>`
- `APP_BASE_URL=https://<staging-web-domain>`
- `API_CORS_ORIGINS=https://<staging-web-domain>`
- `EMAIL_DELIVERY_URL=https://<trusted-email-relay>`
- `EMAIL_DELIVERY_TOKEN=<secret>`
- `PUBLIC_PASSPORT_BASE_URL=https://<staging-web-domain>/p`
- `DEV_AUTH_ENABLED=false`
- `API_PORT` only if required by the Vercel runtime; do not assume a fixed port in a serverless deployment.
- `MIGRATION_DATABASE_URL` belongs only in a controlled migration job/operator environment, not the normal API runtime.

Important: inspect and test the existing API startup logic before staging. `backend/src/main.ts` currently calls `app.listen(port, host)`, sets `API_HOST`, and performs production checks for HTTPS `APP_BASE_URL` and email relay configuration. Vercel's documented NestJS integration supports NestJS entrypoint detection, but the current app's listen/bootstrap behaviour must be confirmed against the Vercel adapter/runtime. If the initial build or request lifecycle fails, make the smallest documented Vercel-compatible bootstrap change and cover it with tests.

## 4. Database

Use managed PostgreSQL; do not run PostgreSQL inside Vercel.

**First candidate:** Neon via Vercel Marketplace. It integrates with Vercel environment variables and offers a free starting tier. Supabase or managed AWS PostgreSQL are alternatives if a pilot's region, network controls, backup requirements, or data residency needs point elsewhere.

Requirements:
- Provision a dedicated staging database first.
- Use TLS and the provider's recommended connection pooling/serverless connection method.
- Keep a non-owner, non-superuser runtime role without `BYPASSRLS`.
- Keep a separate migration role; do not expose migration credentials to the normal API function.
- Apply migrations once from a controlled operator/CI release step, never concurrently on each serverless cold start.
- Verify PostgreSQL row-level security, transaction context, pool behaviour, connection limits, and restore capability under serverless concurrency.
- Never copy local development credentials or real customer data into staging.

**Code issue to review:** `DatabaseService` currently creates a `pg.Pool` with `max: 12`. Confirm the chosen provider's pooling endpoint and total connection budget, then tune pool size for serverless concurrency. Do not assume a per-instance pool of 12 is safe when functions scale horizontally.

## 5. Evidence/document storage — deployment blocker

The current backend documentation states that uploaded evidence is stored on a local private filesystem. Vercel Functions have a read-only deployment filesystem and only temporary writable scratch space. Temporary files are not durable customer storage.

Before enabling customer uploads:
1. Implement a storage adapter behind the existing file-storage service boundary.
2. Use private S3-compatible object storage (or Vercel Blob only if private access, authorization, signed access, and retention requirements are satisfied).
3. Store metadata and object keys in PostgreSQL, not file bytes on the function filesystem.
4. Enforce tenant authorization before issuing upload/download access.
5. Add size/type validation, encryption, lifecycle/retention and deletion handling.
6. Add malware scanning/quarantine before files become available to users.
7. Test upload, download, access revocation, cross-tenant denial, backup and restore.

Until this is complete, keep evidence upload routes disabled in any public staging environment that is accessible to non-developers. Do not use Vercel `/tmp` as a substitute.

## 6. Email and contact form

The API requires HTTPS email delivery configuration in production. Select a transactional email provider or authenticated HTTPS relay and verify:
- email verification
- resend verification
- password reset request and completion
- retries, bounce handling, delivery logs and alerting

The public contact route currently forwards to `CONTACT_WEBHOOK_URL` without authenticating the receiver. Do not configure it with an arbitrary webhook. Either add a signed/shared-secret receiver contract or use a trusted email/CRM provider integration with server-side credentials and rate limiting.

## 7. Rate limiting and serverless behaviour

The API currently uses in-process `express-rate-limit` memory storage. That state is not shared across independent serverless instances and may reset between invocations. Before public production:
- move rate-limit state to a shared store such as Upstash Redis or another supported Redis service;
- configure trusted proxy/IP handling for Vercel's request headers;
- verify limits across multiple function instances;
- review connection pooling and database transaction duration;
- ensure no background job assumes a long-lived process.

Do not run queue consumers, schedulers, or persistent WebSocket processes inside a request-scoped function without an explicitly designed Vercel-compatible alternative.

## 8. Staging deployment sequence

1. Create a Vercel team/project setup appropriate for commercial use. Vercel Hobby is intended for personal, non-commercial use; plan on Pro for a commercial FibraTrace launch.
2. Create the web project with root directory `/`, linked to `feature-/first-customer-demo`.
3. Create the API project with root directory `backend`, linked to the same branch.
4. Create a staging Neon PostgreSQL database and separate runtime/migration credentials.
5. Configure staging environment variables in the correct project only.
6. Test NestJS detection/build and the API health endpoint. Resolve any bootstrap/runtime incompatibility before routing the web app to it.
7. Configure the web project's server-side API origin and verify authentication/session flows.
8. Keep real evidence uploads disabled until the private object-storage adapter and malware controls are implemented.
9. Configure a real email provider and test verification/recovery flows with test accounts.
10. Run database migrations once using the migration role.
11. Run CI and staging acceptance tests: marketing routes, SEO metadata, login, session expiry/revocation, tenant isolation, supplier invitation, document access controls, passport publish/resolve, QR resolution, admin workflows, rate limits, and failure handling.
12. Perform manual desktop/mobile review and inspect Vercel logs, function duration, database connection usage and spend.
13. Only after staging passes should production provider resources, DNS and production branch settings be discussed. Production deployment requires explicit owner approval.

## 9. Cost outline (USD, before taxes)

These are published starting prices/allowances, not a usage forecast or guaranteed total. Actual costs depend on region, traffic, build usage, storage, transfer, email volume, backups and provider plan changes.

| Component | Initial planning estimate |
|---|---|
| Vercel Pro | $20/month platform fee, includes $20 usage credit; additional usage can be billed |
| Neon PostgreSQL | Free starting tier available; paid usage depends on compute/storage/backup needs |
| Vercel Blob | Usage-based; Hobby page currently lists 1 GB storage and 10 GB transfer included, then metered storage/operations/transfer. Confirm Pro allowances and current region pricing before provisioning |
| Upstash Redis | Free starting tier may be available; paid usage depends on commands and capacity |
| Email provider | Provider-specific; free trial/allowance may exist, production volume is billable |
| Domain | Annual registrar charge; depends on chosen domain/TLD |
| Malware scanning | Provider/service-specific; not currently selected |

For an actual commercial launch, budget at least the Vercel Pro platform fee plus any paid database, storage, email, Redis, domain, tax and overage charges. Set Vercel spend notifications/limits and provider budgets before public traffic. Do not promise that the whole production stack will cost $20/month.

## 10. Go-live blockers

- [ ] Vercel staging builds and routes verified for both projects.
- [ ] NestJS serverless bootstrap and health check verified.
- [ ] Database connection pooling tuned for serverless execution.
- [ ] Migrations run as separate controlled operation.
- [ ] Runtime DB role and tenant RLS verified in staging.
- [ ] Private durable object storage adapter implemented and tested.
- [ ] Malware scanning/quarantine and retention/deletion controls implemented.
- [ ] Email verification and password recovery delivered end-to-end.
- [ ] Contact webhook secured or replaced.
- [ ] Shared rate limiting and trusted-proxy configuration tested.
- [ ] Backup/restore drill passed.
- [ ] Monitoring, alerting, log retention, rollback and spend controls configured.
- [ ] Legal, privacy, data processing, retention and customer terms reviewed.
- [ ] Manual browser/mobile UX and security review passed.
- [ ] Owner explicitly approves production deployment.

**No production deployment is authorized by this document.**
