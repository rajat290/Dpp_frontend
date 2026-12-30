export type SeoPage = { title: string; description: string; focus: string; supporting: string[] };

/** Search-intent map. Focus phrases guide visible copy and editorial planning.
 * We intentionally do not emit a meta-keywords tag: it is not a Google ranking signal.
 */
export const seoPages: Record<string, SeoPage> = {
  home: { title: 'Digital Product Passport for Manufacturers & Exporters', description: 'Connect product, material, supplier and evidence information for Digital Product Passport and traceability workflows across manufacturing industries, starting with textiles and apparel.', focus: 'Digital Product Passport for manufacturers and exporters', supporting: ['Digital Product Passport software', 'product traceability platform', 'supplier data collection', 'material traceability', 'manufacturing product data', 'textile and apparel DPP'] },
  platform: { title: 'Digital Product Passport Platform & Product Data Management', description: 'Explore product, material and supplier records, document evidence, traceability relationships and QR-linked Digital Product Passport pages in one workspace.', focus: 'Digital Product Passport platform', supporting: ['product data management software', 'supplier management platform', 'material traceability software', 'QR product identity'] },
  services: { title: 'DPP Implementation & Supply Chain Data Services', description: 'Practical Digital Product Passport readiness, supplier onboarding, product data structuring, document management and traceability services for manufacturers and exporters.', focus: 'Digital Product Passport implementation services', supporting: ['DPP readiness assessment', 'supplier onboarding services', 'supply chain data management', 'product traceability services'] },
  industries: { title: 'Product Traceability Across Manufacturing Industries', description: 'Explore product data, material and component traceability, supplier information and supporting evidence across textiles, apparel, footwear, batteries, automotive, electronics, furniture, construction, renewable energy and industrial equipment.', focus: 'product traceability across manufacturing industries', supporting: ['Digital Product Passport industries', 'battery passport data', 'automotive component traceability', 'electronics product data', 'textile and apparel traceability', 'industrial supply chain data'] },
  'how-it-works': { title: 'How DPP Readiness & Supplier Data Collection Works', description: 'See how a scoped implementation connects product records, supplier responses, supporting documents, traceability relationships and QR-linked passport pages.', focus: 'Digital Product Passport implementation process', supporting: ['supplier data collection workflow', 'supplier onboarding process', 'product traceability workflow', 'DPP pilot'] },
  about: { title: 'About | Textile Product Data & Traceability', description: 'Learn about FibraTrace’s practical approach to Digital Product Passport readiness, supplier information and product traceability for manufacturing supply chains.', focus: 'Digital Product Passport company', supporting: ['supply chain data company', 'product traceability services', 'textile supply chain technology'] },
  pricing: { title: 'Digital Product Passport Implementation Pricing', description: 'Understand indicative scopes for a DPP pilot, broader product and supplier data implementation, and ongoing supply-chain data support.', focus: 'Digital Product Passport implementation cost', supporting: ['DPP pilot pricing', 'product traceability implementation cost', 'supplier data management pricing'] },
  contact: { title: 'Talk to a DPP Implementation Specialist', description: 'Discuss your textile products, supplier information, traceability gaps or Digital Product Passport pilot with FibraTrace.', focus: 'Digital Product Passport consultation', supporting: ['DPP implementation enquiry', 'textile traceability consultation', 'supplier data collection support'] },
  resources: { title: 'Digital Product Passport & Textile Traceability Guides', description: 'Practical guides for textile manufacturers and exporters on Digital Product Passports, supplier data collection, product traceability and evidence management.', focus: 'Digital Product Passport resources', supporting: ['textile traceability guide', 'supplier data collection guide', 'EU ESPR textile DPP', 'product data management'] },
};

export const seoArticles: Record<string, SeoPage> = {
  'digital-product-passport-textile-exporters': {
    title: 'Digital Product Passport for Textile Exporters: A Practical Guide',
    description: 'Learn how textile exporters can scope a first Digital Product Passport pilot, organise material and supplier data, and maintain supporting evidence.',
    focus: 'Digital Product Passport for textile exporters',
    supporting: ['textile exporter DPP readiness', 'garment product data', 'textile supplier information', 'QR product passport'],
  },
  'textile-traceability-data-foundations': {
    title: 'Textile Traceability Data: Connect Products, Materials and Suppliers',
    description: 'Understand the product, material, supplier and document relationships that create a practical textile traceability data foundation.',
    focus: 'textile traceability data',
    supporting: ['fabric traceability', 'material supplier mapping', 'product provenance records', 'textile document traceability'],
  },
  'supplier-data-collection-workflows': {
    title: 'Supplier Data Collection Workflows for Manufacturers',
    description: 'Build clearer supplier information requests, evidence collection, response tracking and review workflows across manufacturing supply chains.',
    focus: 'supplier data collection workflow',
    supporting: ['supplier onboarding process', 'supplier information management', 'manufacturing supplier data', 'supplier document collection'],
  },
  'eu-espr-digital-product-passport-textiles-timeline': {
    title: 'EU Digital Product Passport for Textiles: ESPR Timeline and Preparation',
    description: 'Review the European Commission’s indicative textile DPP timeline and practical steps manufacturers and exporters can take to organise product data.',
    focus: 'EU Digital Product Passport for textiles',
    supporting: ['ESPR textile delegated act', 'EU textile DPP timeline', 'textile exporter DPP readiness', 'Digital Product Passport preparation'],
  },
};
