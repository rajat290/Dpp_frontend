export type MockProvider = 'sap' | 'oracle' | 'dynamics' | 'salesforce';
export type MockScenario = 'success' | 'partial' | 'failure';
export type NormalizedRecord = {
  recordType: 'material' | 'supplier' | 'purchase_order' | 'production_batch' | 'buyer_account' | 'contact' | 'opportunity';
  externalId: string;
  name: string;
  status: 'ready' | 'needs_review';
  attributes: Record<string, string | number | boolean | null>;
};
export type MockSyncResult = {
  provider: MockProvider;
  scenario: MockScenario;
  sourceSystem: string;
  generatedAt: string;
  recordsRead: number;
  recordsCreated: number;
  recordsUpdated: number;
  recordsSkipped: number;
  records: NormalizedRecord[];
  warnings: string[];
  outcome: 'success' | 'partial' | 'failed';
};

type Adapter = {
  label: string;
  read: () => NormalizedRecord[];
};

const sapAdapter: Adapter = {
  label: 'SAP S/4HANA (simulated)',
  read: (): NormalizedRecord[] => [
    { recordType: 'material', externalId: 'SAP-MAT-TS-1001', name: 'Organic cotton jersey 180 GSM', status: 'ready', attributes: { sku: 'MAT-OCJ-180', materialType: 'ROH', composition: '100% organic cotton', baseUnit: 'KG', plant: 'IN10' } },
    { recordType: 'supplier', externalId: 'SAP-V-2048', name: 'KPR Mill Limited', status: 'ready', attributes: { supplierCode: 'V-2048', country: 'India', city: 'Coimbatore', qualification: 'Approved' } },
    { recordType: 'purchase_order', externalId: '4500098214', name: 'Organic jersey fabric procurement', status: 'ready', attributes: { poNumber: '4500098214', supplierCode: 'V-2048', currency: 'INR', quantity: 3200, unit: 'KG', deliveryDate: '2026-12-18' } },
    { recordType: 'production_batch', externalId: 'SAP-ORD-700184', name: 'T-shirt production lot 24A', status: 'needs_review', attributes: { productionOrder: '700184', materialSku: 'MAT-OCJ-180', quantity: 3200, plant: 'IN10', batch: 'LOT-24A' } },
  ],
};

const oracleAdapter: Adapter = {
  label: 'Oracle Fusion Cloud (simulated)',
  read: (): NormalizedRecord[] => [
    { recordType: 'material', externalId: 'ORA-ITEM-77120', name: 'Recycled polyester fleece 280 GSM', status: 'ready', attributes: { itemNumber: '77120', itemClass: 'FABRIC', composition: '65% recycled polyester / 35% cotton', inventoryOrganization: 'BLR_MFG', primaryUom: 'M' } },
    { recordType: 'supplier', externalId: 'ORA-SUP-3108', name: 'Arvind Textiles Limited', status: 'ready', attributes: { supplierNumber: '3108', country: 'India', city: 'Ahmedabad', supplierStatus: 'ACTIVE' } },
    { recordType: 'purchase_order', externalId: 'ORA-PO-880031', name: 'Fleece fabric purchase order', status: 'ready', attributes: { orderNumber: '880031', supplierNumber: '3108', currency: 'INR', orderedQuantity: 5400, uom: 'M', promisedDate: '2026-12-22' } },
    { recordType: 'production_batch', externalId: 'ORA-WO-19044', name: 'Hoodie production work order', status: 'needs_review', attributes: { workOrderNumber: '19044', itemNumber: '77120', plannedQuantity: 1800, organization: 'BLR_MFG', lotNumber: null } },
  ],
};

const dynamicsAdapter: Adapter = {
  label: 'Microsoft Dynamics 365 (simulated)',
  read: (): NormalizedRecord[] => [
    { recordType: 'material', externalId: 'D365-ITEM-CTN-009', name: 'Recycled cotton canvas 320 GSM', status: 'ready', attributes: { itemId: 'CTN-009', productNumber: 'FT-CNV-320', productType: 'Item', netWeightKg: 0.32, legalEntity: 'FTR' } },
    { recordType: 'supplier', externalId: 'D365-VEND-0042', name: 'Sutlej Textiles and Industries', status: 'ready', attributes: { vendorAccount: '0042', countryRegionId: 'IND', city: 'Ludhiana', blocked: false } },
    { recordType: 'purchase_order', externalId: 'D365-PO-000781', name: 'Canvas material purchase order', status: 'ready', attributes: { purchaseOrderNumber: '000781', orderAccount: '0042', currencyCode: 'INR', purchaseQuantity: 2400, purchaseUnit: 'M', deliveryDate: '2026-12-20' } },
    { recordType: 'production_batch', externalId: 'D365-PROD-00318', name: 'Canvas tote production batch', status: 'needs_review', attributes: { productionOrderNumber: '00318', itemId: 'CTN-009', scheduledQuantity: 2400, site: 'BLR', batchNumber: 'BATCH-318' } },
  ],
};

const salesforceAdapter: Adapter = {
  label: 'Salesforce Sales Cloud (simulated)',
  read: (): NormalizedRecord[] => [
    { recordType: 'buyer_account', externalId: 'SF-001928', name: 'Northstar European Retail GmbH', status: 'ready', attributes: { accountNumber: 'AC-1928', type: 'Customer', billingCountry: 'Germany', industry: 'Retail', customerTier: 'Strategic' } },
    { recordType: 'contact', externalId: 'SF-CON-8821', name: 'Mira Schneider', status: 'ready', attributes: { accountId: 'SF-001928', title: 'Sustainable Sourcing Manager', email: 'mira.schneider@example.test', department: 'Sourcing' } },
    { recordType: 'opportunity', externalId: 'SF-OPP-44018', name: 'EU apparel traceability programme', status: 'needs_review', attributes: { accountId: 'SF-001928', stage: 'Qualification', amount: 185000, currencyIsoCode: 'EUR', closeDate: '2027-02-15' } },
  ],
};

const adapters: Record<MockProvider, Adapter> = {
  sap: sapAdapter,
  oracle: oracleAdapter,
  dynamics: dynamicsAdapter,
  salesforce: salesforceAdapter,
};

export const mockProviderLabels: Record<MockProvider, string> = {
  sap: 'SAP',
  oracle: 'Oracle',
  dynamics: 'Microsoft Dynamics 365',
  salesforce: 'Salesforce',
};

export function runMockAdapter(provider: MockProvider, scenario: MockScenario = 'success'): MockSyncResult {
  const adapter = adapters[provider];
  const sourceRecords = adapter.read();
  const warnings: string[] = [];
  let records = sourceRecords;
  let outcome: MockSyncResult['outcome'] = 'success';

  if (scenario === 'partial') {
    records = sourceRecords.filter((record) => record.status === 'ready');
    warnings.push('One sample record was withheld because a required traceability field needs review.');
    outcome = 'partial';
  }
  if (scenario === 'failure') {
    records = [];
    warnings.push('Simulated provider timeout (HTTP 504). No source records were imported.');
    outcome = 'failed';
  }

  const needsReview = records.filter((record) => record.status === 'needs_review').length;
  return {
    provider,
    scenario,
    sourceSystem: adapter.label,
    generatedAt: new Date().toISOString(),
    recordsRead: sourceRecords.length,
    recordsCreated: records.length,
    recordsUpdated: 0,
    recordsSkipped: sourceRecords.length - records.length,
    records,
    warnings: scenario === 'success' && needsReview
      ? [`${needsReview} record(s) were imported with fields flagged for review.`]
      : warnings,
    outcome,
  };
}
