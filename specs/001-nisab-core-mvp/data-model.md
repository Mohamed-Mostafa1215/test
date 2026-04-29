# Data Model: Nisab B2B & Unicorn Features

## 1. Core State (ZakatStoreService)

### ZakatState
The overarching state for the entire calculator workspace.

```typescript
interface ZakatState {
  blocks: AssetBlock[];
  auditLog: AuditLogEntry[];
  showUpgrade: boolean; // PLG Interception flag
  plan: 'individual' | 'business';
}
```

### AssetBlock
A unified model representing any Zakat-eligible asset (Cash, Inventory, Gold, Stocks).

```typescript
interface AssetBlock {
  id: string;
  type: 'cash' | 'gold' | 'trade-assets' | 'stocks';
  label: string;
  value: number; // In the specific currencyCode
  currencyCode: 'EGP' | 'USD' | 'EUR' | 'SAR';
  exchangeRate?: number; // Fetched from MarketService
  
  // Unicorn: Purification (Tathheer)
  purificationAmount?: number;
  isPurificationBlock?: boolean; // If true, this block is for subtraction only

  // Unicorn: Dead-Stock Depreciator
  deadStockValue?: number;
  depreciationRate?: number; // 0.0 to 1.0 (e.g. 0.3 = 30% reduction)
}
```

## 2. Shared Utilities

### AuditLogEntry
```typescript
interface AuditLogEntry {
  id: string;
  timestamp: string;
  actionType: 'CREATE' | 'UPDATE' | 'DELETE' | 'SYSTEM_UPDATE';
  fieldName: string;
  oldValue: any;
  newValue: any;
  userId?: string; // For B2B collaboration
}
```

### MarketplaceRate
```typescript
interface MarketplaceRate {
  base: 'EGP';
  timestamp: string;
  rates: {
    USD: number;
    EUR: number;
    SAR: number;
    GOLD_24K: number;
    SILVER_999: number;
  };
}
```
