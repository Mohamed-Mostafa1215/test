# Research: Nisab B2B & Unicorn Features

## 1. B2B Purification Filter (Tathheer)

### Decision
Implement as a dedicated input field in the `CashBlock` component that updates a `purificationAmount` signal in the `ZakatStoreService`.

### Rationale
- **Accuracy**: Subtracting interest before the Zakat calculation is the standard Sharia compliance requirement (Tathheer).
- **User Trust**: Clear visual labeling (`bg-rose-50`) ensures users understand this money is being treated differently.

### Alternatives Considered
- Automatically detecting interest: Rejected, as this requires bank integration (Open Banking) which is out of scope for MVP.

---

## 2. Multi-Currency FX Engine

### Decision
Utilize the existing `MarketService` to poll an Edge BFF endpoint every 60 minutes for live rates (USD/EUR/SAR to EGP).

### Rationale
- **Performance**: Polling on the server (BFF) and providing a simple JSON response to the client ensures the frontend remains zero-latency.
- **Security**: Keeps API keys for rate providers hidden in the BFF.

---

## 3. Dead-Stock Depreciator

### Decision
Implement a toggle in the `TradeAssets` block that reveals an "Estimated Market Value Adjustment" (%) slider or input.

### Rationale
- **Compliance**: Zakat on trade assets is due on "Market Value", not "Cost". If a product is unsellable at cost, it must be depreciated.
- **Flexibility**: Allowing the user to define the depreciation percentage covers various industries (Retail vs. Fast-moving goods).

---

## 4. Live Audit Trail & Time Machine

### Decision
Implement a "Log" array in the `ZakatStoreService` that records every mutation to the blocks (Type, OldValue, NewValue, Timestamp).

### Rationale
- **Transparency**: Mandatory for B2B collaboration to track who changed what.
- **Simplicity**: Since state is already signal-based, we can easily push entries to the log array inside the signals' update functions or effects.
