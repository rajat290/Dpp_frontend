# FibraTrace Enterprise UX Architecture & Design System

**Status:** Phase 2 foundation specification  
**Branch:** `feature/enterprise-design-system`  
**Scope:** Authenticated workspaces, supplier workspace, internal administration, public passport and customer demonstration  
**Implementation boundary:** This phase defines the shared system and its adoption contract. Existing screens are not globally restyled until Phase 3 migration.

## 1. Product experience principles

1. **One platform, role-aware workspaces.** Brand teams, manufacturers/exporters, suppliers, reviewers and platform administrators share a coherent visual language, but see only the navigation, tasks and actions appropriate to their permissions.
2. **Workflow before decoration.** Each screen must make its purpose, current state, next action and consequences clear.
3. **Progressive disclosure.** Keep frequent tasks visible; place advanced or infrequent controls in contextual menus, detail panels or secondary views.
4. **Evidence and provenance are explicit.** Distinguish supplier-reported information, uploaded evidence, reviewed evidence, verified facts and missing information. Never imply certification or regulatory compliance from a submitted document alone.
5. **Dense when useful, calm by default.** Use tables and structured records for operational work, with clear hierarchy and controlled whitespace. Avoid decorative KPI cards that hide the underlying work.
6. **Accessible across devices and capabilities.** Support keyboard, touch, assistive technology, zoom, low-bandwidth environments and narrow screens.
7. **International by design.** Avoid hard-coded country assumptions, ambiguous dates, currency assumptions, and text layouts that break with translation.

## 2. Visual direction

### Brand character
- Professional, precise, calm and operational.
- Indigo is the primary action and identity color, carried forward from the existing FibraTrace marketing brand.
- Neutral surfaces and dark ink carry most information; color is reserved for hierarchy, actions and meaningful state.
- Coral is not a default action/status color in the application. Retain it for marketing accents where appropriate.
- Avoid gradients, oversized decorative illustrations, excessive rounded cards, tiny uppercase labels and low-contrast grey text in operational screens.

### Typography
- UI: DM Sans with system sans-serif fallbacks.
- Display/marketing headings: Bricolage Grotesque may remain for brand continuity; do not use it for dense tables, forms or long operational content.
- Use the type scale in `app/design-system/tokens.css`.
- Body and table content should default to 14px or 16px depending on density; supporting text must remain comfortably readable.
- Numeric values should use tabular numerals where alignment improves scanning.

### Color semantics
- Brand indigo: primary actions, selected navigation, links and focus treatment.
- Neutral: content, dividers, surfaces and secondary actions.
- Success: completed/accepted states.
- Warning: due soon, needs attention or pending review.
- Danger: failed, rejected, destructive or blocked states.
- Info: informational and in-progress states.
- Every status must include a text label or accessible name; color alone is never sufficient.

## 3. Layout architecture

### Desktop (>= 1200 CSS px)
- Persistent left navigation with a stable width and optional collapsed mode.
- Global top bar for workspace context, search, notifications, help and account controls.
- Main content area with breadcrumbs, page title, concise description and contextual primary action.
- Content width should support operational tables without stretching prose across the full viewport.
- Use a consistent page grid and align page headers, filters, tables and detail panels.

### Tablet (768–1199 CSS px)
- Sidebar may collapse to an icon rail or controlled drawer.
- Keep the current workspace and navigation context discoverable.
- Toolbars wrap or move secondary actions into an overflow menu.
- Tables switch to a deliberately selected compact layout; avoid shrinking text to fit.

### Mobile (< 768 CSS px)
- Use a compact top bar and accessible navigation drawer or bottom-level navigation for a small number of primary destinations.
- Convert record tables into labelled record rows/cards or a priority-column list; do not simply scale a desktop table down.
- Keep the primary action reachable and preserve context when opening details.
- Forms use a single column, persistent labels, clear validation and appropriately sized controls.
- Minimum touch target must meet WCAG 2.2 AA; aim for 44x44 CSS px for primary touch actions where practical.
- Avoid horizontal page scrolling. Allow local horizontal scrolling only for data that genuinely requires two-dimensional comparison, with an accessible alternative.

### Responsive breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Breakpoints are guidance, not a substitute for content-driven layout testing.

## 4. Information architecture

### Shared application shell
- Workspace switcher (only when the user belongs to multiple workspaces).
- Global search, help, notifications and profile/account menu.
- Breadcrumbs and page-level context.
- Consistent status vocabulary and contextual action placement.

### Brand / manufacturer workspace
1. Overview
2. Product catalogue
3. Materials and components
4. Supply-chain network
5. Suppliers
6. Supplier requests
7. Documents and evidence
8. Digital passports
9. Reports (permission-gated)
10. Workspace settings (administrator-gated)
11. Account security

### Supplier workspace
1. Supplier overview / task inbox
2. Requests assigned to the supplier
3. Submission history
4. Documents and evidence
5. Organization profile and facilities (where supported)
6. Account security

Supplier users should land on actionable assigned work, not a reduced copy of the buyer's entire workspace.

### Reviewer / auditor experience
- Assigned review queue
- Evidence detail with source, linked record, submitted-by, received date and version history
- Review decision with reason and next step
- Traceability context and audit history
- Read-only by default unless the role explicitly grants write actions

### Platform administration
- Client/workspace directory
- User and access management
- Operational tasks and assignments
- Activity and audit history
- Platform reports and configuration

### Public passport
- Public-facing product identity and approved-to-publish information only
- Clear source/provenance labels where appropriate
- Mobile-first, low-friction information hierarchy
- No internal workspace controls or private supplier data

**Permission rule:** Navigation visibility is not authorization. The backend remains the source of truth for every read/write action. UI controls must reflect effective permissions but must never replace server-side authorization.

## 5. Reusable component contract

Build shared components only where behavior and semantics are genuinely shared. Avoid a monolithic component that accepts dozens of unrelated flags.

### Navigation and page structure
- `AppShell`, `PrimaryNavigation`, `WorkspaceSwitcher`, `GlobalHeader`, `Breadcrumbs`, `PageHeader`
- Navigation items require a stable label, destination, optional icon, permission rule and active-state behavior.
- Active navigation must be programmatically exposed, not indicated by color alone.

### Data and records
- `DataTable`: sorting, pagination, row selection, column labels, empty/loading/error states and responsive strategy.
- `FilterBar`: applied-filter chips, clear-all and visible filter count.
- `SearchField`: label, clear action, keyboard behavior and no-results state.
- `StatusBadge`: semantic tone plus explicit text label.
- `RecordSummary`: key identifiers, ownership, last-updated and current state.
- `ActivityTimeline`: actor, action, timestamp and related record.
- `BulkActionBar`: appears only when selection is possible and permission allows the action.

### Forms and actions
- `FormField`: persistent label, optional/required indication, help text, error text and accessible description.
- `FormSection`: grouped fields with clear headings.
- `Button`: primary, secondary, tertiary, destructive and link variants; disabled/loading states.
- `Dialog` / `Drawer`: focus management, Escape handling, labelled title and return focus.
- `Toast` / `InlineAlert`: clear result, next step and dismiss behavior where appropriate.
- `FileUpload`: allowed formats, maximum size, progress, retry and submission result.
- `EmptyState`: explain why there is no data and provide a permitted next action.

### Evidence and workflow
- `EvidenceCard`: document type, supplier/source, linked record, received date, version and review state.
- `ReviewDecisionPanel`: accept/reject/request-correction actions only when authorized, with reason and audit record.
- `RequestStatus`: requested, opened, submitted, under review, changes requested, accepted, expired or cancelled where backend states support them.
- `LineageGraph`: accessible text/list alternative for product-material-supplier relationships.

## 6. Data table standards

- Tables are for comparison and repeated operational records, not for every content layout.
- Provide meaningful column names, sorting state, pagination and row actions.
- Keep identifiers and primary record names visible.
- Support server-side filtering/sorting/pagination when dataset size requires it; do not load an unbounded dataset just to filter in the browser.
- Preserve selection state intentionally when paging or filtering; explain when selection is page-local.
- Show loading skeletons, no-results states, true empty states and recoverable errors distinctly.
- On narrow screens, prioritize key columns and move secondary attributes into a labelled detail view. Use horizontal scrolling only when comparison requires it and provide clear scroll affordance.
- Never encode critical values only in color or icons.

## 7. Forms and workflow standards

- Use persistent labels; placeholders are examples, not labels.
- Group long forms into logical steps or sections and show progress where useful.
- Explain accepted file types, required evidence, units and expected formats before submission.
- Validate on submit and provide inline correction guidance; preserve entered data after recoverable errors.
- Confirm destructive or irreversible actions and state their consequences.
- Distinguish saved draft, submitted, received, under review, accepted and published states.
- Do not display success until the server confirms the operation.
- Show actor, timestamp and version history for consequential evidence and approval actions.

## 8. Accessibility baseline

Target WCAG 2.2 Level AA for the application experience.

- Text contrast: at least 4.5:1 for normal text and 3:1 for large text.
- UI component boundaries and meaningful graphical objects: at least 3:1 against adjacent colors.
- All functionality available by keyboard; visible focus and logical focus order.
- Focus must not be obscured by sticky headers, drawers or dialogs.
- Pointer targets meet WCAG 2.2 AA 24x24 CSS px minimum or a documented exception; aim for 44x44 for common touch actions.
- No color-only status communication.
- Correct labels, instructions, error association and programmatic names.
- Dialogs manage focus and return focus to the invoking control.
- Support 200% text resizing and reflow at 320 CSS px without loss of content/functionality, except genuinely two-dimensional content.
- Respect reduced-motion preferences.
- Provide a text/list alternative for visual traceability graphs.

Reference: [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/).

## 9. Internationalization and supplier usability

- Store timestamps in a consistent canonical format and display them in the user's selected locale/time zone.
- Use unambiguous dates and explicit units; never assume US/India date ordering.
- Keep currency formatting separate from numeric storage and avoid assuming one currency for all organizations.
- Support long translated labels and variable text expansion.
- Design for non-native English readers: plain language, explicit instructions and explained abbreviations.
- Support mobile uploads, retry/resume behavior where technically available, and clear upload progress.
- Do not assume every supplier has a desktop, high-speed connection or enterprise IT support.
- Language selection and translated content are a staged capability; do not claim full multilingual support until translations and QA exist.

## 10. Adoption and migration rules

1. The new tokens are namespaced with `--ft-` to avoid collisions with the existing marketing and workspace CSS.
2. This phase does not globally import the token file or overwrite existing legacy tokens.
3. Phase 3 adopts the design system through the shared application shell and a small set of foundational components.
4. Migrate one workspace/module at a time; do not redesign all screens in one unreviewable change.
5. Preserve route contracts, API payloads, authentication, tenant isolation, database schema and backend authorization.
6. Keep demo-only behavior visibly labelled and separate from live customer operations.
7. Every migrated module must pass build, route, permission, keyboard, responsive and workflow regression checks before release.
8. Do not merge a visual change that has not been inspected in the rendered application.

## 11. Phase 2 acceptance criteria

- [x] Product experience principles documented.
- [x] Visual direction and semantic color rules documented.
- [x] Namespaced design tokens created.
- [x] Typography, spacing, shape, elevation and motion scales defined.
- [x] Desktop/tablet/mobile layout architecture documented.
- [x] Role-aware information architecture documented.
- [x] Shared component contracts documented.
- [x] Data table and form behavior standards documented.
- [x] WCAG 2.2 AA baseline documented.
- [x] Internationalization and supplier usability requirements documented.
- [ ] Rendered design-system specimen / component preview.
- [ ] Token adoption in the shared application shell.
- [ ] Visual and accessibility validation in browser.

The unchecked items are intentionally reserved for implementation and validation in the next application migration phase.
