export type IndustryCapabilityStatus = 'product-foundation' | 'assisted-service' | 'roadmap';

export type IndustryProfile = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  title: string;
  description: string;
  cardChallenge: string;
  cardValue: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  imageCreditUrl: string;
  accent: string;
  challenges: { title: string; detail: string }[];
  workflow: { stage: string; title: string; detail: string }[];
  outcomes: string[];
  ctaTitle: string;
  ctaCopy: string;
};

export const industries: IndustryProfile[] = [
  {
    slug: 'textiles-apparel',
    name: 'Textiles & Apparel',
    shortName: 'Textiles',
    eyebrow: 'MATERIAL-TO-GARMENT DATA',
    title: 'Connect the information behind every textile product.',
    description: 'Bring fibre, yarn, fabric, processing, garment components, suppliers and supporting evidence into a clearer product-data picture—without assuming every tier is already visible.',
    cardChallenge: 'Fibre, processing and component information often sits across mills, processors, garment units and buyer spreadsheets.',
    cardValue: 'Relate material and supplier records to the finished style, then organise the evidence needed for buyer conversations.',
    image: 'https://images.unsplash.com/photo-1777923311853-d14b7beb9fec?auto=format&fit=crop&w=1500&q=80',
    imageAlt: 'Two colleagues reviewing fabric swatches at a desk',
    imageCredit: 'EqualStock / Unsplash',
    imageCreditUrl: 'https://unsplash.com/',
    accent: 'Fabric, fibre and processing lineage',
    challenges: [
      { title: 'Multi-tier supplier visibility', detail: 'A garment may depend on separate spinning, weaving, dyeing, finishing and assembly businesses, each holding only part of the product story.' },
      { title: 'Fibre and material origin', detail: 'Fibre composition, source details and material declarations may arrive in different formats and levels of detail.' },
      { title: 'Certificates and evidence', detail: 'Certificates, test reports and transaction documents need clear links to the supplier, material or product they describe.' },
      { title: 'Buyer information requests', detail: 'Export teams can be asked to assemble product and supplier details from email, spreadsheets and buyer portals under time pressure.' }
    ],
    workflow: [
      { stage: '01', title: 'Fibre & yarn supplier', detail: 'Capture available fibre composition, yarn specifications, source details and supplier records.' },
      { stage: '02', title: 'Fabric mill & processor', detail: 'Relate fabric construction, dyeing or finishing steps and the evidence supplied for those stages.' },
      { stage: '03', title: 'Garment manufacturer', detail: 'Connect style specifications, trims, labels, component materials and assembly information.' },
      { stage: '04', title: 'Exporter & buyer', detail: 'Review the selected product record and share only the information appropriate for the buyer.' }
    ],
    outcomes: ['A more organised view of material and supplier information', 'Clearer links between product styles, inputs and supporting files', 'A repeatable starting point for buyer data requests', 'Selected product information prepared for sharing or a DPP experience'],
    ctaTitle: 'Make textile product information easier to collect and share.',
    ctaCopy: 'Start with a product group, the buyer questions you receive and the information already available across your supply chain.'
  },
  {
    slug: 'electronics',
    name: 'Electronics',
    shortName: 'Electronics',
    eyebrow: 'COMPONENT & ASSEMBLY DATA',
    title: 'Bring component, supplier and product records into one view.',
    description: 'Connect device and equipment records to the components, materials, manufacturing partners and technical documents that support them.',
    cardChallenge: 'A finished device can contain many sub-assemblies and sourced components, with documentation spread across supplier systems.',
    cardValue: 'Create a structured product context for component relationships, supplier evidence and selected product information.',
    image: 'https://images.unsplash.com/photo-1632914146475-bfe6fa6b2a12?auto=format&fit=crop&w=1500&q=80',
    imageAlt: 'Technician assembling electronic equipment on a production line',
    imageCredit: 'Alireza Hatami / Unsplash',
    imageCreditUrl: 'https://unsplash.com/',
    accent: 'Components, sub-assemblies and declarations',
    challenges: [
      { title: 'Component-level relationships', detail: 'Boards, chips, connectors, casings and sub-assemblies may come from different suppliers and need to be related to the finished product.' },
      { title: 'Material and substance information', detail: 'Composition and material declarations can vary by component, supplier and product revision.' },
      { title: 'Supplier documentation', detail: 'Technical specifications, test reports, declarations and quality records need a reliable product or component context.' },
      { title: 'Revision and manufacturing records', detail: 'Teams may need to understand which component or document revision applies to a particular product configuration.' }
    ],
    workflow: [
      { stage: '01', title: 'Component suppliers', detail: 'Collect component identifiers, supplier details and available declarations or technical files.' },
      { stage: '02', title: 'Sub-assembly teams', detail: 'Relate boards, modules, casings and other sub-assemblies to the relevant input records.' },
      { stage: '03', title: 'Device manufacturer', detail: 'Connect the product configuration, manufacturing information and supporting documentation.' },
      { stage: '04', title: 'Brand, distributor or service partner', detail: 'Prepare a controlled product information view for the intended business audience.' }
    ],
    outcomes: ['A clearer component-to-product relationship map', 'Supplier and technical documents organised in context', 'Better visibility of missing or outdated product information', 'More consistent responses to customer and partner requests'],
    ctaTitle: 'Make component information easier to trace across product teams.',
    ctaCopy: 'We can scope a first product family and map the component records and supplier evidence already available.'
  },
  {
    slug: 'batteries-energy-storage',
    name: 'Batteries & Energy Storage',
    shortName: 'Batteries',
    eyebrow: 'CELL-TO-SYSTEM INFORMATION',
    title: 'Structure the product information behind battery systems.',
    description: 'Organise cell, module, pack, material, supplier and manufacturing records, with a foundation for lifecycle information and battery-passport data readiness.',
    cardChallenge: 'Battery information spans raw materials, cells, modules, packs, production and lifecycle stages.',
    cardValue: 'Relate the available records and evidence across battery assemblies while making information gaps visible.',
    image: 'https://images.unsplash.com/photo-1598299803204-b73796f43289?auto=format&fit=crop&w=1500&q=80',
    imageAlt: 'Worker operating machinery on a factory line',
    imageCredit: 'Sam Moghadam / Unsplash',
    imageCreditUrl: 'https://unsplash.com/',
    accent: 'Raw materials, cells and lifecycle records',
    challenges: [
      { title: 'Raw-material sourcing', detail: 'Upstream material details may pass through refiners, processors, cell suppliers and other intermediaries.' },
      { title: 'Cell, module and pack composition', detail: 'The relationship between cell chemistry, modules, packs and finished storage systems needs clear product context.' },
      { title: 'Production and supplier evidence', detail: 'Manufacturing records, supplier declarations and quality documents can be held by different organisations.' },
      { title: 'Lifecycle and end-of-life information', detail: 'Operational, repair, reuse and recycling information may be created at different points and is not always available at product creation.' }
    ],
    workflow: [
      { stage: '01', title: 'Material & refining partners', detail: 'Organise available material origin information and supporting supplier evidence.' },
      { stage: '02', title: 'Cell manufacturer', detail: 'Relate cell identifiers, specifications, composition data and production records.' },
      { stage: '03', title: 'Module & pack integrator', detail: 'Connect cells, modules, pack configuration and system-level documentation.' },
      { stage: '04', title: 'Equipment maker & lifecycle partner', detail: 'Maintain the agreed product information and add lifecycle records as they become available.' }
    ],
    outcomes: ['A structured view of cell, module and pack relationships', 'Supplier and manufacturing evidence connected to relevant records', 'Clearer identification of lifecycle data gaps', 'A more organised foundation for battery-passport information work'],
    ctaTitle: 'Build a clearer information foundation for battery products.',
    ctaCopy: 'Discuss the product level you want to start with—cells, modules, packs or complete energy-storage systems.'
  },
  {
    slug: 'automotive-components',
    name: 'Automotive & Components',
    shortName: 'Automotive',
    eyebrow: 'PARTS & MULTI-TIER SUPPLIERS',
    title: 'Connect component provenance to the products that use it.',
    description: 'Bring part records, material declarations, supplier details, manufacturing evidence and customer information requests into a more consistent structure.',
    cardChallenge: 'OEM and Tier supplier networks involve nested components, revisions, plants and quality documentation.',
    cardValue: 'Relate selected parts and materials to their suppliers and supporting records for clearer handovers.',
    image: 'https://images.unsplash.com/photo-1797954130218-150729c6567f?auto=format&fit=crop&w=1500&q=80',
    imageAlt: 'Two workers assembling a car body on a production line',
    imageCredit: 'Andreas Conrad / Unsplash',
    imageCreditUrl: 'https://unsplash.com/',
    accent: 'Part numbers, revisions and supplier tiers',
    challenges: [
      { title: 'Multi-tier supplier networks', detail: 'A component may contain sub-components sourced through several supplier tiers, each with separate data owners.' },
      { title: 'Part and material declarations', detail: 'Material composition, origin details and technical declarations need to remain associated with the correct part or revision.' },
      { title: 'Quality and manufacturing records', detail: 'Inspection reports, process records and plant-level documents can be difficult to retrieve in product context.' },
      { title: 'OEM and customer data requests', detail: 'Suppliers may need to respond to structured requests while protecting information that is not intended for every recipient.' }
    ],
    workflow: [
      { stage: '01', title: 'Raw-material & sub-part suppliers', detail: 'Organise material details, sub-part identifiers and available declarations.' },
      { stage: '02', title: 'Tier 2 & Tier 1 suppliers', detail: 'Relate assemblies, part revisions, manufacturing locations and quality documents.' },
      { stage: '03', title: 'Component or vehicle manufacturer', detail: 'Connect selected parts and assemblies to the product configuration and source records.' },
      { stage: '04', title: 'OEM & authorised customer', detail: 'Prepare a scoped information package for the customer request and intended access.' }
    ],
    outcomes: ['Improved organisation of part and supplier records', 'Clearer links between revisions, materials and evidence', 'Less fragmented preparation for customer data requests', 'A structured starting point for selected traceability use cases'],
    ctaTitle: 'Bring more structure to component and supplier information.',
    ctaCopy: 'Start with a part family, a customer information request or a defined supplier tier.'
  },
  {
    slug: 'furniture-wood',
    name: 'Furniture & Wood Products',
    shortName: 'Furniture & Wood',
    eyebrow: 'TIMBER, PANELS & FINISHES',
    title: 'Connect wood, material and supplier evidence to finished products.',
    description: 'Organise timber and panel inputs, finishes, components, manufacturing partners and chain-of-custody documentation in the context of the furniture or wood product.',
    cardChallenge: 'Timber, panels, hardware, coatings and finished goods can each have different suppliers and evidence trails.',
    cardValue: 'Keep product and material records connected to the supplier and chain-of-custody information available.',
    image: 'https://images.unsplash.com/photo-1779031242515-205111711b23?auto=format&fit=crop&w=1500&q=80',
    imageAlt: 'Carpenter working on wood with hand tools',
    imageCredit: 'Minh Đức / Unsplash',
    imageCreditUrl: 'https://unsplash.com/',
    accent: 'Timber origin and component evidence',
    challenges: [
      { title: 'Timber and board origin', detail: 'Wood, veneer, plywood, MDF and other board inputs can have different source and processing histories.' },
      { title: 'Chain-of-custody documentation', detail: 'Supplier certificates and transaction records need to be associated with the relevant material, supplier and product scope.' },
      { title: 'Mixed-material construction', detail: 'Furniture combines wood, metal, foam, textiles, adhesives, coatings and hardware from multiple suppliers.' },
      { title: 'Product and batch identity', detail: 'Teams may need to connect a finished range or SKU to the material and production records that apply to it.' }
    ],
    workflow: [
      { stage: '01', title: 'Forestry & material supplier', detail: 'Record available timber, board, veneer and source documentation details.' },
      { stage: '02', title: 'Panel, treatment & component partner', detail: 'Relate processing, finishes, hardware and other component information.' },
      { stage: '03', title: 'Furniture manufacturer', detail: 'Connect product models, material lists, production sites and supplier evidence.' },
      { stage: '04', title: 'Exporter, retailer or project buyer', detail: 'Share selected product information and relevant supporting references.' }
    ],
    outcomes: ['A clearer material and component view for each selected product', 'Chain-of-custody evidence organised with its relevant records', 'Better visibility of supplier documentation gaps', 'More consistent product information for retail and project handovers'],
    ctaTitle: 'Make the material story behind furniture easier to organise.',
    ctaCopy: 'Choose a product range or material group and identify the supplier evidence already held by your team.'
  },
  {
    slug: 'construction-products',
    name: 'Construction Products & Materials',
    shortName: 'Construction',
    eyebrow: 'MATERIALS & TECHNICAL DECLARATIONS',
    title: 'Bring construction product data and supporting documents together.',
    description: 'Structure product composition, manufacturer and supplier details, technical documentation and environmental information for the building products your business makes or supplies.',
    cardChallenge: 'Construction product information is spread across technical files, declarations, test evidence, batches and project handovers.',
    cardValue: 'Give product records a consistent place for composition, performance references and supporting documents.',
    image: 'https://images.unsplash.com/photo-1773844389459-110d2b5e18e2?auto=format&fit=crop&w=1500&q=80',
    imageAlt: 'Two women in hard hats and workwear smiling',
    imageCredit: 'Sikwe Scarter / Unsplash',
    imageCreditUrl: 'https://unsplash.com/',
    accent: 'Product declarations and technical files',
    challenges: [
      { title: 'Product composition and sourcing', detail: 'Cement, steel, insulation, glass, timber and composite products rely on inputs from different suppliers and production sites.' },
      { title: 'Technical documentation', detail: 'Specifications, test reports, performance declarations and installation information need to stay tied to the right product.' },
      { title: 'Environmental information', detail: 'Environmental product declarations and related evidence may have specific scopes, versions and validity periods.' },
      { title: 'Project and distributor handovers', detail: 'Product information is requested by distributors, contractors, designers and project teams in different formats.' }
    ],
    workflow: [
      { stage: '01', title: 'Raw-material suppliers', detail: 'Collect available material specifications, origin details and supporting declarations.' },
      { stage: '02', title: 'Material processor', detail: 'Relate production batches, processing steps and relevant test or quality records.' },
      { stage: '03', title: 'Construction product manufacturer', detail: 'Maintain product specifications, composition and technical documentation in context.' },
      { stage: '04', title: 'Distributor & project team', detail: 'Share the selected technical and product information for the relevant project or product scope.' }
    ],
    outcomes: ['Product documentation easier to locate and maintain', 'Clearer links between products, inputs and technical evidence', 'Better visibility of document versions and information gaps', 'More consistent responses to distributor and project requests'],
    ctaTitle: 'Make construction product information easier to manage.',
    ctaCopy: 'Discuss one product family, its technical documents and the information requested by your downstream partners.'
  },
  {
    slug: 'solar-renewable-energy',
    name: 'Solar & Renewable Energy',
    shortName: 'Solar & Energy',
    eyebrow: 'MODULES, COMPONENTS & PROJECT DATA',
    title: 'Connect solar equipment records across suppliers and projects.',
    description: 'Organise module, inverter, mounting and electrical component information alongside supplier records, manufacturing evidence and project documentation.',
    cardChallenge: 'A solar installation depends on modules and components from multiple manufacturers, with evidence requested across procurement and project delivery.',
    cardValue: 'Relate equipment records to supplier and manufacturing information, then prepare a consistent project handover.',
    image: 'https://images.unsplash.com/photo-1719848576338-9516ba7ccd8b?auto=format&fit=crop&w=1500&q=80',
    imageAlt: 'Installer in a hard hat fitting a solar panel',
    imageCredit: 'Siwawut Phoophinyo / Unsplash',
    imageCreditUrl: 'https://unsplash.com/',
    accent: 'Module, inverter and project documentation',
    challenges: [
      { title: 'Module and component identity', detail: 'Modules, inverters, junction boxes, mounting structures and electrical components each have separate product and supplier records.' },
      { title: 'Material and manufacturing provenance', detail: 'Cell, glass, frame and other component information may be held by upstream suppliers and manufacturing partners.' },
      { title: 'Quality and performance evidence', detail: 'Datasheets, test reports, warranty details and quality records need to be connected to the correct equipment model or batch.' },
      { title: 'Buyer and project documentation', detail: 'Developers, EPCs, asset owners and procurement teams may request consistent equipment information for project files and handovers.' }
    ],
    workflow: [
      { stage: '01', title: 'Material & component suppliers', detail: 'Organise available glass, cell, frame, inverter and electrical component information.' },
      { stage: '02', title: 'Module & equipment manufacturer', detail: 'Connect model identifiers, production details, specifications and test documentation.' },
      { stage: '03', title: 'Exporter, distributor or EPC', detail: 'Relate equipment records to procurement lots and the relevant project scope.' },
      { stage: '04', title: 'Developer & asset owner', detail: 'Prepare a selected equipment information set for project delivery and future reference.' }
    ],
    outcomes: ['A more connected view of equipment and component records', 'Supplier documents linked to relevant product models', 'Clearer preparation of procurement and project information', 'A structured base for product lifecycle information as it becomes available'],
    ctaTitle: 'Bring supplier and equipment information closer to project teams.',
    ctaCopy: 'Start with a module or equipment range and the documentation your buyers or EPC partners request.'
  },
  {
    slug: 'industrial-machinery',
    name: 'Industrial Machinery',
    shortName: 'Machinery',
    eyebrow: 'EQUIPMENT, PARTS & TECHNICAL RECORDS',
    title: 'Give machinery and component information a connected home.',
    description: 'Relate machine models and assemblies to parts, suppliers, manufacturing records and technical documentation, with a path to lifecycle information where data is available.',
    cardChallenge: 'Equipment makers manage complex bills of material, supplier parts, manuals, revisions and service records.',
    cardValue: 'Connect selected equipment and part records to their source documents and supplier context.',
    image: 'https://images.unsplash.com/photo-1764114903065-4cc137dd303b?auto=format&fit=crop&w=1500&q=80',
    imageAlt: 'Workers operating heavy machinery in a factory',
    imageCredit: 'Zoshua Colah / Unsplash',
    imageCreditUrl: 'https://unsplash.com/',
    accent: 'Assemblies, spare parts and technical files',
    challenges: [
      { title: 'Part and assembly relationships', detail: 'A machine can combine mechanical, electrical, hydraulic and control assemblies sourced from different suppliers.' },
      { title: 'Technical documentation', detail: 'Specifications, drawings, manuals, declarations and test records need to stay associated with the right model or revision.' },
      { title: 'Supplier and production provenance', detail: 'Manufacturing sites, component suppliers and process records may sit in separate systems or folders.' },
      { title: 'Service and lifecycle information', detail: 'Maintenance, repair and spare-part history can be created after delivery and may need a separate operating workflow.' }
    ],
    workflow: [
      { stage: '01', title: 'Parts & component suppliers', detail: 'Capture part identifiers, supplier details and available specifications or declarations.' },
      { stage: '02', title: 'Assembly manufacturer', detail: 'Relate sub-assemblies, production information and relevant quality records.' },
      { stage: '03', title: 'Machine builder', detail: 'Connect machine models, bills of material and technical documentation.' },
      { stage: '04', title: 'Distributor, operator & service partner', detail: 'Share selected equipment information and plan how lifecycle records will be maintained.' }
    ],
    outcomes: ['Equipment records linked to relevant parts and suppliers', 'Technical files easier to locate by model or assembly', 'Improved visibility of missing supplier information', 'A clearer foundation for service and lifecycle data workflows'],
    ctaTitle: 'Connect the information behind your equipment portfolio.',
    ctaCopy: 'Choose a machine family, assembly or spare-parts group and map the information held by your teams and suppliers.'
  },
  {
    slug: 'packaging-paper',
    name: 'Packaging & Paper',
    shortName: 'Packaging & Paper',
    eyebrow: 'FIBRE, RECYCLED CONTENT & CONVERTING',
    title: 'Connect packaging materials to suppliers and product evidence.',
    description: 'Organise paper, board, films, coatings, inks and converted packaging records with supplier certificates and available chain-of-custody evidence.',
    cardChallenge: 'Packaging combines substrates, coatings, inks and converting processes, while recycled-content and sourcing evidence may come from multiple suppliers.',
    cardValue: 'Relate material composition and supplier documents to the packaging format and customer information request.',
    image: 'https://images.unsplash.com/photo-1681726267019-ce6433fd7b49?auto=format&fit=crop&w=1500&q=80',
    imageAlt: 'Woman stacking flat cardboard in a packaging plant',
    imageCredit: 'Kat von Wood / Unsplash',
    imageCreditUrl: 'https://unsplash.com/',
    accent: 'Substrates, recycled content and chain of custody',
    challenges: [
      { title: 'Fibre and substrate sourcing', detail: 'Paper, board, pulp and alternative substrates may move through mills, merchants and converters.' },
      { title: 'Recycled-content evidence', detail: 'Claims about recycled inputs depend on supplier records, scope and supporting documentation.' },
      { title: 'Material composition', detail: 'Coatings, barriers, adhesives, inks and laminates can change the composition of a finished packaging product.' },
      { title: 'Certificates and customer requests', detail: 'Certificates, chain-of-custody records and packaging specifications need to be available in the right product context.' }
    ],
    workflow: [
      { stage: '01', title: 'Pulp, paper & substrate supplier', detail: 'Organise available fibre, recycled-content, grade and source information.' },
      { stage: '02', title: 'Coating & converting partner', detail: 'Relate coatings, inks, adhesives, laminations and converting records.' },
      { stage: '03', title: 'Packaging manufacturer', detail: 'Connect packaging formats, specifications, material composition and evidence.' },
      { stage: '04', title: 'Brand owner & customer', detail: 'Prepare selected packaging information and supporting references for customer requests.' }
    ],
    outcomes: ['Material and supplier details organised by packaging format', 'Recycled-content and certificate evidence easier to review', 'Clearer links between substrates, converting steps and finished packs', 'More consistent product information for brand customers'],
    ctaTitle: 'Make packaging material information easier to evidence.',
    ctaCopy: 'Start with a packaging format, substrate or customer request and identify the records already available.'
  },
  {
    slug: 'footwear-leather',
    name: 'Footwear & Leather',
    shortName: 'Footwear & Leather',
    eyebrow: 'HIDE, TEXTILE & COMPONENT ORIGIN',
    title: 'Connect footwear materials, components and supplier evidence.',
    description: 'Bring leather, textiles, soles, trims, chemicals, manufacturing partners and product records into a clearer view for footwear and leather goods.',
    cardChallenge: 'A shoe or leather product combines hides, textiles, soles, adhesives, hardware and finishing steps across multiple suppliers.',
    cardValue: 'Relate material and component details to each style, with supporting documents organised for review.',
    image: 'https://images.unsplash.com/photo-1477517787936-70ba786643fd?auto=format&fit=crop&w=1500&q=80',
    imageAlt: 'Hands shaping a shoe on a last',
    imageCredit: 'Raoul Ortega / Unsplash',
    imageCreditUrl: 'https://unsplash.com/',
    accent: 'Leather, textile and component provenance',
    challenges: [
      { title: 'Leather and raw-material origin', detail: 'Hide, tanning and finishing information may pass through traders, tanneries and material suppliers.' },
      { title: 'Multi-material product construction', detail: 'Uppers, linings, insoles, outsoles, adhesives and trims can each have different material and supplier records.' },
      { title: 'Chemical and certification documents', detail: 'Chemical declarations, test reports and certificates need clear links to the relevant material, process or supplier.' },
      { title: 'Style and factory traceability', detail: 'Brands and exporters may need to connect style specifications to factories, components and supporting evidence.' }
    ],
    workflow: [
      { stage: '01', title: 'Hide, leather & textile suppliers', detail: 'Organise available origin, material composition and supplier evidence.' },
      { stage: '02', title: 'Tannery & component makers', detail: 'Relate tanning or finishing details, soles, adhesives, trims and test documents.' },
      { stage: '03', title: 'Footwear manufacturer', detail: 'Connect style, bill of materials, factory details and production records.' },
      { stage: '04', title: 'Exporter, brand & buyer', detail: 'Review the selected style information and share the appropriate product details.' }
    ],
    outcomes: ['A clearer material and component map for each style', 'Supplier and chemical evidence organised in product context', 'Better visibility of missing origin and factory information', 'More consistent preparation for buyer information requests'],
    ctaTitle: 'Bring footwear material and supplier information together.',
    ctaCopy: 'Choose a footwear style or leather product and map the material, component and factory information behind it.'
  }
];

export const industryBySlug = Object.fromEntries(industries.map((industry) => [industry.slug, industry])) as Record<string, IndustryProfile>;
