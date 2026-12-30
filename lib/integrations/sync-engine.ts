import { runMockAdapter, type MockProvider, type MockScenario, type NormalizedRecord } from './mock-adapters';

export type SyncScenario = MockScenario | 'invalid';

export type CanonicalIntegrationRecord = {
  tenantId: string;
  source: MockProvider;
  sourceRecordType: NormalizedRecord['recordType'];
  sourceId: string;
  recordType: NormalizedRecord['recordType'];
  displayName: string;
  attributes: Record<string, string | number | boolean | null>;
  validation: 'ready' | 'needs_review';
  warnings: string[];
  idempotencyKey: string;
};

export type SyncEngineResult = {
  tenantId: string;
  provider: MockProvider;
  scenario: SyncScenario;
  sourceSystem: string;
  generatedAt: string;
  attempts: number;
  recordsRead: number;
  recordsCreated: number;
  recordsUpdated: number;
  recordsSkipped: number;
  duplicates: number;
  invalid: number;
  needsReview: number;
  records: CanonicalIntegrationRecord[];
  warnings: string[];
  outcome: 'success' | 'partial' | 'failed';
  nextKnownKeys: string[];
};

const requiredFields: Partial<Record<NormalizedRecord['recordType'], string[]>> = {
  material: ['name'],
  supplier: ['name'],
  purchase_order: ['name', 'currency'],
  production_batch: ['name'],
  buyer_account: ['name'],
  contact: ['name'],
  opportunity: ['name'],
};

function firstValue(attributes: NormalizedRecord['attributes'], keys: string[]) {
  for (const key of keys) {
    const value = attributes[key];
    if (value !== undefined && value !== null && value !== '') return value;
  }
  return null;
}

export function normalizeProviderRecord(provider: MockProvider, tenantId: string, record: NormalizedRecord): CanonicalIntegrationRecord {
  const a = record.attributes;
  const attributes: CanonicalIntegrationRecord['attributes'] = { ...a };
  switch (record.recordType) {
    case 'material':
      attributes.sourceMaterialCode = firstValue(a, ['sku', 'itemNumber', 'itemId', 'productNumber']);
      attributes.composition = firstValue(a, ['composition']);
      attributes.unitOfMeasure = firstValue(a, ['baseUnit', 'primaryUom']);
      attributes.facilityCode = firstValue(a, ['plant', 'inventoryOrganization', 'legalEntity']);
      break;
    case 'supplier':
      attributes.sourceSupplierCode = firstValue(a, ['supplierCode', 'supplierNumber', 'vendorAccount']);
      attributes.country = firstValue(a, ['country', 'countryRegionId']);
      attributes.city = firstValue(a, ['city']);
      attributes.supplierStatus = firstValue(a, ['qualification', 'supplierStatus', 'blocked']);
      break;
    case 'purchase_order':
      attributes.orderNumber = firstValue(a, ['poNumber', 'orderNumber', 'purchaseOrderNumber']);
      attributes.supplierReference = firstValue(a, ['supplierCode', 'supplierNumber', 'orderAccount']);
      attributes.quantity = firstValue(a, ['quantity', 'orderedQuantity', 'purchaseQuantity']);
      attributes.unitOfMeasure = firstValue(a, ['unit', 'uom', 'purchaseUnit']);
      attributes.currency = firstValue(a, ['currency', 'currencyCode']);
      attributes.requestedDeliveryDate = firstValue(a, ['deliveryDate', 'promisedDate']);
      break;
    case 'production_batch':
      attributes.productionOrder = firstValue(a, ['productionOrder', 'workOrderNumber', 'productionOrderNumber']);
      attributes.materialReference = firstValue(a, ['materialSku', 'itemNumber', 'itemId']);
      attributes.quantity = firstValue(a, ['quantity', 'plannedQuantity', 'scheduledQuantity']);
      attributes.facilityCode = firstValue(a, ['plant', 'organization', 'site']);
      attributes.batchReference = firstValue(a, ['batch', 'lotNumber', 'batchNumber']);
      break;
    case 'buyer_account':
      attributes.accountReference = firstValue(a, ['accountNumber']);
      attributes.country = firstValue(a, ['billingCountry']);
      attributes.industry = firstValue(a, ['industry']);
      attributes.customerTier = firstValue(a, ['customerTier']);
      break;
    case 'contact':
      attributes.accountReference = firstValue(a, ['accountId']);
      attributes.jobTitle = firstValue(a, ['title']);
      attributes.email = firstValue(a, ['email']);
      attributes.department = firstValue(a, ['department']);
      break;
    case 'opportunity':
      attributes.accountReference = firstValue(a, ['accountId']);
      attributes.stage = firstValue(a, ['stage']);
      attributes.amount = firstValue(a, ['amount']);
      attributes.currency = firstValue(a, ['currencyIsoCode']);
      attributes.expectedCloseDate = firstValue(a, ['closeDate']);
      break;
  }

  const idempotencyKey = [tenantId, provider, record.recordType, record.externalId].join(':');
  return {
    tenantId,
    source: provider,
    sourceRecordType: record.recordType,
    sourceId: record.externalId,
    recordType: record.recordType,
    displayName: record.name.trim(),
    attributes,
    validation: record.status,
    warnings: [],
    idempotencyKey,
  };
}

export function validateCanonicalRecord(record: CanonicalIntegrationRecord): string[] {
  return (requiredFields[record.recordType] ?? []).filter((field) => {
    if (field === 'name') return !record.displayName;
    return record.attributes[field] === undefined || record.attributes[field] === null || record.attributes[field] === '';
  });
}

export function runIntegrationSync(
  provider: MockProvider,
  tenantId: string,
  existingKeys: ReadonlySet<string> = new Set(),
  scenario: SyncScenario = 'success',
): SyncEngineResult {
  if (!tenantId.trim()) throw new Error('A tenant identifier is required to run a sync.');
  const source = runMockAdapter(provider, 'success');
  const warnings: string[] = [];
  let attempts = 1;
  let outcome: SyncEngineResult['outcome'] = 'success';
  let sourceRecords = source.records;

  if (scenario === 'failure') {
    attempts = 3;
    outcome = 'failed';
    warnings.push('Simulated provider timeout (HTTP 504) persisted after 3 attempts. No records were imported.');
    sourceRecords = [];
  } else if (scenario === 'partial') {
    attempts = 2;
    outcome = 'partial';
    warnings.push('A transient provider response required one retry. Records with validation warnings were held for review.');
  } else if (scenario === 'invalid') {
    outcome = 'partial';
    warnings.push('The test payload contains a deliberately blank record name to exercise required-field validation.');
    sourceRecords = source.records.map((record, index) => index === 0 ? { ...record, name: '   ' } : record);
  }

  const accepted: CanonicalIntegrationRecord[] = [];
  const nextKnownKeys = new Set(existingKeys);
  let duplicates = 0;
  let invalid = 0;
  let needsReview = 0;
  let skippedByScenario = scenario === 'failure' ? source.recordsRead : 0;

  for (const sourceRecord of sourceRecords) {
    if (scenario === 'partial' && sourceRecord.status === 'needs_review') {
      needsReview += 1;
      skippedByScenario += 1;
      continue;
    }
    const canonical = normalizeProviderRecord(provider, tenantId, sourceRecord);
    const missing = validateCanonicalRecord(canonical);
    if (missing.length) {
      invalid += 1;
      skippedByScenario += 1;
      warnings.push(`${canonical.sourceId} skipped: required field(s) missing: ${missing.join(', ')}.`);
      continue;
    }
    if (nextKnownKeys.has(canonical.idempotencyKey)) {
      duplicates += 1;
      skippedByScenario += 1;
      continue;
    }
    if (canonical.validation === 'needs_review') {
      needsReview += 1;
      canonical.warnings.push('Source record is marked for manual review before downstream use.');
    }
    nextKnownKeys.add(canonical.idempotencyKey);
    accepted.push(canonical);
  }

  if (scenario === 'success' && (duplicates > 0 || invalid > 0 || needsReview > 0)) outcome = 'partial';
  return {
    tenantId,
    provider,
    scenario,
    sourceSystem: source.sourceSystem,
    generatedAt: new Date().toISOString(),
    attempts,
    recordsRead: source.recordsRead,
    recordsCreated: accepted.length,
    recordsUpdated: 0,
    recordsSkipped: skippedByScenario,
    duplicates,
    invalid,
    needsReview,
    records: accepted,
    warnings,
    outcome,
    nextKnownKeys: [...nextKnownKeys],
  };
}
