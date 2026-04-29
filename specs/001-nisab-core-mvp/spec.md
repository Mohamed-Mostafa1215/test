# Feature Specification: Nisab Core MVP

**Feature Branch**: `001-nisab-core-mvp`  
**Created**: 2026-04-13  
**Status**: Draft  
**Input**: User description: "Create baseline specification for Nisab MVP based on Constitution"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Instant Zakat Calculation (Priority: P1)

As an individual user, I want to land on the page, input my assets without logging in, and see my Zakat total instantly in real-time.

**Why this priority**: Delivers the exact mission of zero-friction "Freemium Engine" B2C value immediately.

**Independent Test**: Can be fully tested by opening the site entirely offline/incognito, entering numbers, and seeing the updated Zakat amount instantly without network calls or logins.

**Acceptance Scenarios**:

1. **Given** the user lands on the homepage, **When** they type `5000` into the Money block, **Then** the Zakat Total instantly changes to `125` (2.5%).
2. **Given** the user has input amounts, **When** they look at the Left Panel (Smart Guide), **Then** they see contextual Islamic rulings related to money and Nisab validity.

---

### User Story 2 - Local Data Preservation (Priority: P1)

As a returning user, I want my inputted financial details to persist across sessions without sending my data to the backend.

**Why this priority**: Adheres to the "Zero-Knowledge Privacy" constitution clause assuring user trust.

**Independent Test**: Can be tested by filling data, refreshing the browser, and verifying the state remains fully populated over LocalStorage.

**Acceptance Scenarios**:

1. **Given** the user has filled in their assets, **When** they refresh the tab, **Then** the inputs and calculated Zakat totals are perfectly restored.
2. **Given** the user inspects network traffic, **When** financial data is entered, **Then** no network requests are sent transmitting this data.

---

### User Story 3 - B2B Advanced Corporate Workspace (Priority: P2)

As a corporate user on a subscription, I want to access a complex workspace to calculate trade assets and export official compliance reports.

**Why this priority**: Essential for the core monetization "B2B Monetization" strategy, but secondary to the primary B2C loop.

**Independent Test**: Authenticate as a corporate user, process a complex corporate ledger, and generate a PDF report.

**Acceptance Scenarios**:

1. **Given** the user is in a B2B workspace, **When** they finish calculating, **Then** a "Generate PDF Compliance Report" button is active.

## Requirements *(mandatory)*

### Functional Requirements

*Constitution Validations (Nisab)*:
- Ensure requirement fulfills Zakat ecosystem goals, including integration of Islamic Jurisprudence (Fiqh).
- Requirements avoid compromising 3rd party API keys in user-facing applications.

- **FR-001**: System MUST provide interactive asset blocks (Money, Gold, Stocks, Inventory) in the Right Workspace Panel.
- **FR-002**: System MUST render associated Fiqh guidance dynamically in the Left Smart Guide Panel based on the active requested block.
- **FR-003**: System MUST calculate aggregate zakat instantly upon change.
- **FR-004**: System MUST encrypt and store individual financial entries exclusively in the browser's local cache.
- **FR-005**: System MUST allow PDF generation for B2B users on-demand.
- **FR-006**: System MUST securely retrieve live market prices (Gold/Silver/Currencies) via backend proxies, never exposing 3rd-party API keys to the user.

### Key Entities

- **AssetBlock**: Represents categorized wealth (e.g., Cash, Gold, Stocks), including value, eligibility constraints (Nisab threshold), and relevant Zakat rate.
- **ZakatState**: The overarching state encompassing all AssetBlocks and the grand computable total, synced with local cache.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users see calculation results instantly (perceived as zero latency) when typing digits in inputs.
- **SC-002**: 100% of user financial data is handled strictly client-side on B2C paths, verifiable via network monitor.
- **SC-003**: A user can navigate and complete a simple B2C Zakat calculation flow in under 3 clicks/interactions.

## Unicorn Features (B2B SaaS Innovation)

### 1. B2B Purification Filter (Tathheer)
**Objective**: Build a specialized input block inside the Cash/Bank block to separate non-Zakat-eligible interest (فوائد بنكية) from the core Zakat base.
- **UI**: Visual separation using `bg-rose-50 border-rose-200 text-rose-900`.
- **Logic**: Amount subtracted from total cash block BEFORE 2.5% Zakat calculation.
- **Feedback**: Small badge: "سيتم استبعاد هذا الرقم من الوعاء الزكوي وتوجيهه للصدقة العامة."

### 2. Multi-Currency FX Engine
**Objective**: Handle multiple currencies (USD, EUR, SAR, EGP) for global business compliance.
- **Feature**: "Multi-vocal Vaults" where user inputs amounts in different currencies.
- **Logic**: Real-time conversion via Edge BFF market-rates endpoint.
- **Value**: Automatic valuation of foreign assets at current market rates for Zakat day.

### 3. Dead-Stock Depreciator
**Objective**: Adjust inventory valuation for Zakat based on market reality rather than cost.
- **Feature**: Toggle named "تضمين بضاعة راكدة" (Include Dead Stock).
- **Logic**: Side field for "Depreciation Rate" (e.g., 30% reduction).
- **Value**: Accurate Zakat on trade assets (عروض التجارة) based on current saleability.

### 4. Live Audit Trail & Time Machine
**Objective**: Transparency in collaborative workspaces.
- **Feature**: Sidebar "سجل التدقيق" (Audit Log).
- **Logic**: Timeline of changes (User X excluded Y amount, System updated gold price, etc.).
- **Value**: High trust and accountability for corporate accounting.

## Assumptions

- We assume users have modern browsers supporting encrypted local caching.
- PDF generation libraries will only be loaded when actively requested by B2B users.
- Live market prices are available from a reliable third-party provider and proxied via our own Backend-for-Frontend (BFF).
