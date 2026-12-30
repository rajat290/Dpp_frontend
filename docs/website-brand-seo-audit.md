# FibraTrace — Website identity, SEO and conversion audit

**Working brand:** FibraTrace  
**Descriptor:** Product data & traceability  
**Positioning:** Digital Product Passport readiness and supply-chain data workflows for textile and apparel businesses.  
**Status:** Working brand direction only. This is not a legal entity name or trademark/domain clearance.

## Brand system
- Name rationale: “Fibra” evokes fibre and material; “Trace” communicates product and supply-chain traceability.
- Logo concept: an F-shaped woven path with three connected data points, representing product, material and supplier records.
- Primary indigo: #3B3BF0. Deep indigo: #2626B0. Accent coral: #FF5A3C. Soft coral: #FFE9E3. Canvas: #F7F8FC. Soft section surface: #ECECFF.
- Typography: Bricolage Grotesque for the public marketing site, with DM Sans as a supporting sans-serif fallback. The authenticated product workspace retains its separate operational typography and visual system.
- Voice: specific, calm, commercially literate and practical. Avoid “revolutionary”, “guaranteed compliance”, “fully compliant” or “end-to-end verified” unless evidence supports them.

## Search positioning
| URL | Intent | Primary target | Supporting phrases |
|---|---|---|---|
| / | Commercial discovery | Digital Product Passport for textile manufacturers | DPP software, textile traceability, garment exporter product data |
| /platform | Product evaluation | Digital Product Passport platform | product data management, supplier management, material traceability |
| /services | Hire implementation partner | DPP implementation services | DPP readiness, supplier onboarding, document management |
| /industries | Sector research | textile supply chain traceability | apparel traceability, garment exporter data, material traceability |
| /how-it-works | Process evaluation | Digital Product Passport implementation process | supplier data collection workflow, DPP pilot |
| /about | Brand validation | Digital Product Passport company | supply-chain data company, product traceability |
| /pricing | Commercial investigation | Digital Product Passport implementation cost | DPP pilot pricing, supplier data service pricing |
| /contact | Lead conversion | Digital Product Passport consultation | DPP implementation enquiry, textile traceability consultation |
| /resources | Informational | Digital Product Passport resources | textile traceability guides, supplier data collection |
| /resources/digital-product-passport-textile-exporters | Informational | Digital Product Passport for textile exporters | textile exporter DPP readiness, garment product data, QR product passport |
| /resources/textile-traceability-data-foundations | Informational | textile traceability data | fabric traceability, material supplier mapping, product provenance |
| /resources/supplier-data-collection-workflows | Informational | supplier data collection workflow | supplier onboarding, supplier information management, document collection |
| /resources/eu-espr-digital-product-passport-textiles-timeline | Informational / regulatory research | EU Digital Product Passport for textiles | ESPR textile delegated act, EU textile DPP timeline, exporter readiness |

These are strategic targets, not measured search volumes or ranking-difficulty claims. Validate country-specific volumes and SERP composition with Keyword Planner and Search Console before forecasting traffic.


## Search-result and competitor positioning review

A current search-result review for textile DPP software surfaces several clear buyer-language clusters:
- “Digital Product Passport software for textile exporters/manufacturers” and product-level passport creation.
- “Supplier data collection”, “textile traceability”, “material traceability” and multi-tier supplier collaboration.
- “DPP implementation services”, readiness assessments, data capture, data management and evidence/document workflows.
- QR-linked product pages are a common feature phrase, but QR codes alone are not a defensible differentiator.

Examples reviewed include DPPass’s exporter-oriented passport platform, Filovera’s textile manufacturer positioning, Retraced’s fashion supply-chain and supplier-lifecycle platform, and SGS’s DPP implementation services. These are market-positioning observations, not independent performance assessments.

The FibraTrace positioning should therefore differentiate on a realistic combination: hands-on implementation for manufacturers/exporters, practical supplier follow-up and evidence organisation, product/material relationship mapping, and a platform workflow that can grow from a scoped pilot. Do not claim independent verification, certification, full tier coverage, automated legal compliance or standards conformance unless the capability is implemented and substantiated.

## Technical SEO
- Unique page titles and descriptions; canonical URLs only when the real site origin is configured.
- Organization, WebSite and Article structured data only for supported facts. Do not invent address, phone, legal entity, reviews, certifications or customer logos.
- Sitemap includes public marketing and editorial pages only. Private workspace, supplier and admin surfaces are excluded.
- Sign-in, sign-up, customer demo and legal templates are noindex until legal details and policies are reviewed.
- Do not add a meta-keywords tag. Integrate buyer phrases naturally into title, H1, headings, body copy, alt text and internal-link labels.
- Configure NEXT_PUBLIC_SITE_URL to the actual canonical HTTPS origin before deployment; never publish example.com as canonical.

## Regulatory accuracy
The European Commission identifies textiles as a priority product group under the ESPR and currently lists Q3–Q4 2027 as the indicative period for adoption of the textile delegated act. Sector-specific requirements and implementation details remain subject to the relevant legal acts and updates. Use “prepare”, “readiness”, “organise information” and “support implementation”; do not claim every textile exporter already has a universal DPP obligation or that the platform certifies compliance.

Primary reference: https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/textile-apparel_en

## Page and component audit
- Header/footer: replace placeholder company name and lettermark; use one primary CTA; remove unverified contact/legal-entity details; retain mobile navigation.
- Homepage: lead with the textile DPP and traceability buyer problem; explain product records → supplier data → evidence → traceability → passport; label sample UI as illustrative.
- Platform: describe implemented modules in buyer language; distinguish information review from independent verification.
- Services: explain customer problem, scope and deliverable; avoid compliance guarantees or certification claims.
- Industries: keep textiles/apparel as current focus; mark other sectors as future expansion.
- How it works: present ten steps as a flexible scoped engagement, not a mandatory programme.
- About: remove founder/company placeholders and invented credentials; describe early-stage status transparently.
- Pricing: label ranges as indicative planning estimates and state scope drivers.
- Contact: remove placeholder contact details; route enquiries through the form; make next steps clear without an unsupported response SLA.
- Resources: distinct article titles/descriptions, editorial byline, related internal links and dated regulatory claims.
- Legal/private areas: legal pages remain noindex until reviewed; sign-in, workspace, supplier and admin routes stay out of the sitemap; demo remains illustrative and noindex.

## Name screening note

A preliminary exact-name web search for FibraTrace did not surface an obvious exact-match brand result in the indexed results reviewed. This is not a trademark clearance, company-name check or domain-availability confirmation. Other candidate names were rejected after searches surfaced existing technology brands or close commercial uses. The Indian Trade Marks Registry [public search](https://tmrsearch.ipindia.gov.in/tmrpublicsearch/) is the authoritative starting point for a formal search, and should be reviewed by trademark counsel in relevant classes before committing to the name. Do not register a domain or file a mark based only on this preliminary scan.

## Component-level review and changes

### Header and navigation — components/SiteChrome.tsx
- Applied the FibraTrace SVG mark and wordmark to header and footer.
- Updated the descriptor to “Product data & traceability”.
- Added expanded-state and control semantics to the mobile navigation button.
- Kept the primary CTA consistent around discussing a scoped DPP pilot.
- Follow-up: manually test keyboard focus, menu close behavior, 320px mobile width and desktop nav wrapping.

### Shared conversion and capability components — components/Sections.tsx
- Updated the default CTA to reference a practical DPP pilot and ask for product/supplier context.
- Capability cards remain concise; future improvement is to add one grounded workflow screenshot per capability once the product UI has been manually reviewed.

### Enquiry form — components/ContactForm.tsx and app/contact/page.tsx
- Removed placeholder email, phone and address details rather than inventing contact information.
- Replaced them with guidance on what a manufacturer/exporter should include in an enquiry.
- Restricted the industry selector to textiles/apparel as current focus and other manufacturing as discovery only.
- Follow-up: confirm the production API delivery path, privacy notice wording, spam controls and confirmation email before public launch.

### Resource search and article pages — components/ResourceBrowser.tsx and app/resources/[slug]/page.tsx
- Resource search now searches article headings and body text as well as title, category and description.
- Articles use a FibraTrace Editorial byline instead of an invented individual.
- Article pages use unique query-led metadata, article structured data, contextual related guides and official source links where applicable.
- Follow-up: add original diagrams, product examples and expert-reviewed detail; avoid publishing thin pages just to target more keywords.

### Dynamic marketing pages — app/[slug]/page.tsx and lib/pages.ts
- Platform, services, industries, how-it-works, about and pricing remain separate intent-focused landing pages.
- Platform CTA now opens the public interactive demo rather than sending visitors into a sign-in gated workspace.
- Removed founder placeholder language; early-stage status is described without inventing credentials.
- Legal template pages are noindex and excluded from the sitemap until reviewed.

### Homepage — app/page.tsx and app/home.css
- Repositioned the hero around DPP readiness for textile and apparel supply chains.
- Made supplier data, material information, evidence and traceability explicit.
- Added a carefully qualified EU ESPR textile context section with a link to the European Commission.
- Kept the product preview illustrative and sample-based.
- Follow-up: validate visual hierarchy, line breaks and CTA visibility on real mobile devices.

### Search indexing and metadata
- Added unique title/description targets for every public marketing page and resource article.
- Added Organization structured data without invented company address, phone, reviews or legal entity.
- Sitemap now contains only public marketing and resource URLs and requires NEXT_PUBLIC_SITE_URL.
- Robots excludes API, authentication, workspace, supplier, admin and customer demo routes.
- Customer demo, admin, public passport, sign-in, sign-up, supplier and workspace surfaces are noindex.
- Canonical tags are withheld until the actual site origin is configured, preventing localhost/example-domain canonicals.



## Section-by-section experience audit

### Homepage
1. **Hero:** now states the textile DPP use case directly and has one primary pilot CTA. Follow-up: compare headline length and line breaks on small screens.
2. **Problem cards:** explain disconnected records, supplier follow-up and missing product relationships. Follow-up: add quantified customer pain only after discovery interviews validate it.
3. **Capability grid:** covers supplier, product/material, document, traceability, passport and data-collection workflows. Follow-up: link each card to the matching platform/service section.
4. **Workflow visual:** communicates the product → supplier → evidence → passport sequence. Keep it labelled illustrative until a real product screenshot is approved.
5. **Audience cards:** textile mills, apparel manufacturers, garment exporters and sourcing teams. Follow-up: create deeper landing pages only when each segment has distinct proof and content.
6. **Service teaser:** explains assess, structure and connect. Follow-up: add deliverables and expected pilot duration only after operating capacity is confirmed.
7. **Regulatory context:** explains the EU textile timeline with an official source and avoids stating that all exporters already have a current DPP mandate.
8. **FAQ:** covers DPP meaning, pilot scope, compliance limitations and current industry focus. Follow-up: add questions collected from real prospect calls.
9. **Final CTA:** points to the contact form. Follow-up: track form starts, successful submissions and booked meetings after analytics consent is settled.

### Platform page
- The eight capability modules are logically grouped around company/client access, suppliers, product/material records, documents, data collection, traceability, passport/QR and dashboards.
- Keep the illustrative-screen disclaimer visible.
- Follow-up: show one real, redacted workflow capture for each major capability; distinguish “reviewed” from independently verified or certified evidence.

### Services page
- Seven service cards cover readiness, product/material data, supplier onboarding, document/evidence, traceability, QR identity and managed updates.
- Each service explains customer problem, typical scope, method and outcome.
- Follow-up: publish clear inclusions/exclusions, customer responsibilities, delivery assumptions and acceptance criteria for each paid pilot.

### Industries page
- Four current audiences map to textile mills, apparel manufacturers, garment exporters and buying/sourcing organisations.
- Other sectors are explicitly future expansion.
- Follow-up: add buyer-specific use cases only after discovery confirms different search intent and buying triggers.

### How-it-works page
- Ten steps describe consultation through ongoing data maintenance.
- Copy says the sequence can be scoped to a pilot rather than implying every customer must buy a large programme.
- Follow-up: add a visual swimlane for customer, FibraTrace operator and supplier responsibilities.

### About page
- Early-stage status is stated plainly; no founder credentials, customer counts or company registration details are invented.
- Follow-up: add founder-approved biography, company registration name, location and verifiable experience once approved for publication.

### Pricing page
- Pilot, larger implementation and monthly managed-data ranges are labelled indicative.
- Follow-up: document price drivers (product count, supplier count, evidence volume, data quality, number of facilities, languages, update cadence), payment milestones and exclusions. Do not present the current estimates as final rate-card commitments without founder approval.

### Contact page
- The form asks for work email, company, customer type, industry focus and a scoped message.
- Placeholder contact channels were removed; the form is the single enquiry path.
- Follow-up: verify that the production endpoint is configured and that a successful submission reaches a monitored inbox/CRM before promoting the form.

### Resource centre and article detail
- The resource hub supports topic filtering and full-text search across article content.
- Article detail pages include reading time, dates, contents navigation, related guides, editorial byline and source links.
- Follow-up: build a 90-day editorial plan around validated questions from exporters, supplier managers and European buyers; update regulatory articles whenever official timelines change.

### Authentication and customer workspace
- FibraTrace identity now appears on sign-in, workspace navigation and internal operations surfaces.
- Workspace data pages explain that counts are data-completeness indicators, not compliance scores.
- Follow-up: perform authenticated desktop/mobile usability testing with a real customer role and a supplier role.

### Supplier portal and public passport
- Public passport branding now matches FibraTrace. The sample view states that example data is not a compliance declaration.
- Supplier routes remain private/noindex.
- Follow-up: test the full invitation → supplier sign-in → request → upload → customer review flow with real email delivery and real devices.

### Internal operations console
- The operations area carries the FibraTrace mark and is excluded from search indexing.
- Follow-up: keep internal-only labels distinct from customer-facing language and test role boundaries with dedicated operator accounts.

### Shared components and accessibility
- Mobile navigation has explicit expanded state and control linkage.
- Resource search uses search input semantics and topic buttons expose pressed state.
- Existing global focus-visible and reduced-motion support remains in place.
- Follow-up: complete keyboard-only, screen-reader, contrast, zoom and mobile touch-target checks on the deployed build.


## Inputs still required before public launch
- Confirm legal business name and obtain trademark counsel review.
- Confirm domain and set NEXT_PUBLIC_SITE_URL.
- Supply verified business email, phone and address only if these should be public.
- Provide founder-approved biography/photo if desired.
- Have privacy, terms and cookie policies reviewed against actual data flows.
- Add Search Console/analytics after privacy decisions; submit sitemap after domain is live.
- Complete manual desktop/mobile QA and verify the production contact-form delivery path.
