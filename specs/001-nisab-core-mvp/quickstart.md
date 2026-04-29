# Quickstart: Nisab B2B & Unicorn Features

## 1. Setup

### Prerequisites
- Node.js 18+ & npm/pnpm
- Angular CLI 21+
- Edge BFF (Node.js/Express) running on port 3000

---

## 2. Main Logic Flow

### Calculator: B2B Purification Filter
1.  **UI**: In the `CashBlockComponent`, add a muted rose input for "Tathheer".
2.  **Signal**: Update the `ZakatStoreService.blocks()` for the target ID with a `purificationAmount`.
3.  **Calculation**: In the `grandTotal()` computed signal, ensure `purificationAmount` is subtracted from the block value BEFORE the 2.5% multiplication.

### Dashboard: Multi-Currency FX Engine
1.  **Interface**: Update `MarketService` to fetch `/api/v1/market-rates`.
2.  **Mapping**: Automatically convert non-EGP blocks to EGP using the fetched rate.
3.  **Visual**: Add currency flags to the block list for high-trust UX.

### Feedback: Audit Trail
1.  **Tracking**: In any setter function in `ZakatStoreService`, push to the `auditLog()` signal array.
2.  **Display**: Show a scrolling timeline of changes in a sidebar component.

---

## 3. Development Commands

```bash
# Start Frontend
ng serve --port 4200

# Start BFF
cd server && npm run dev
```

---

## 4. Testing Plan

```bash
# Unit Tests (Logic)
npm run test

# E2E Tests (Prerendering + Multi-Currency)
npm run e2e
```
