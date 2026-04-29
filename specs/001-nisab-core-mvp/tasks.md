# Tasks: Nisab Core MVP (Unicorn B2B Features)

**Input**: Design documents from `/specs/001-nisab-core-mvp/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure per implementation plan (Angular v21 SPA + BFF)
- [x] T002 Initialize Angular v21 with Standalone Components and Signals in repo root
- [x] T003 Initialize BFF API backend (Node.js/Express) in `server/` directory
- [x] T004 [P] Configure Tailwind CSS v4 and workspace formatting tools in repo root

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [x] T005 [P] Setup Backend-for-Frontend (BFF) API routing for external market rates in `server/src/routes/`
- [x] T006 [P] Implement `ZakatStoreService` with base Signals in `src/app/core/services/`
- [x] T007 [P] Implement `MarketService` for polling rate data in `src/app/core/services/`
- [x] T008 [P] Create base CSS variable tokens for green emerald theme in `src/styles.css`
- [x] T009 Create base "Split Smart Canvas" layout in `src/app/shared/layouts/nisab-layout/`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Instant Zakat Calculation (Priority: P1) 🎯 MVP

**Goal**: B2C users can input assets and see Zakat total instantly without login.

**Independent Test**: Enter 5000 in a money block on the home page and verify the Zakat Total instantly shows 125.

### Implementation for User Story 1

- [x] T010 [P] [US1] Create `AssetBlock` entity model in `src/app/data-model.md`
- [x] T011 [P] [US1] Create `CalculatorComponent` in `src/app/features/calculator/`
- [x] T012 [P] [US1] Implement `CashBlockComponent` in `src/app/features/calculator/components/`
- [x] T013 [US1] Implement real-time Zakat calculation logic using `computed()` in `ZakatStoreService`
- [x] T014 [US1] Bind aggregate total to UI display with `tabular-nums` in `src/app/features/calculator/`

---

## Phase 4: User Story 2 - Local Data Preservation (Priority: P1)

**Goal**: Persist user data in the browser locally for privacy.

**Independent Test**: Fill data, refresh browser, and verify all inputs are restored from LocalStorage.

### Implementation for User Story 2

- [x] T015 [US2] Implement `LocalStorageService` with data encryption in `src/app/core/services/`
- [x] T016 [US2] Add `effect()` to `ZakatStoreService` to sync state with `LocalStorageService`
- [x] T017 [US2] Implement state hydration logic on app initialization in `src/app/app.config.ts`

---

## Phase 5: User Story 4 - B2B Purification Filter (Priority: Unicorn)

**Goal**: Separate non-eligible interest from Zakat base.

**Independent Test**: Enter 1000 in Purification field and verify Zakat base decreases by 1000 before calculation.

### Implementation for User Story 4

- [x] T018 [P] [US4] Add `purificationAmount` to `AssetBlock` model in `src/app/core/models/zakat.models.ts`
- [x] T019 [US4] Implement `PurificationFilterComponent` with rose styling in `src/app/features/calculator/components/`
- [x] T020 [US4] Update `computed()` Zakat logic to subtract purification amount in `ZakatStoreService`

---

## Phase 6: User Story 5 - Multi-Currency Engine (Priority: Unicorn)

**Goal**: Automatic conversion of global assets using live market rates.

**Independent Test**: Add a USD block and verify it converts to EGP in the total using the current rate.

### Implementation for User Story 5

- [ ] T021 [P] [US5] Add `currencyCode` and `exchangeRate` to `AssetBlock` in `src/app/data-model.md`
- [ ] T022 [US5] Implement currency selection UI in `AssetBlockComponent`
- [ ] T023 [US5] Implement async FX rate resolution in `MarketService` via BFF call

---

## Phase 7: User Story 6 - Dead-Stock Depreciator (Priority: Unicorn)

**Goal**: Adjust trade asset valuation based on market reality.

**Independent Test**: Toggle "Include Dead Stock", set 30% depreciation, and verify asset subtotal decreases by 30%.

### Implementation for User Story 6

- [x] T024 [P] [US6] Add `depreciationRate` to `AssetBlock` in `src/app/core/models/zakat.models.ts`
- [x] T025 [US6] Create `InventoryDepreciatorComponent` in `src/app/features/zakat-calculator/components/inventory-depreciator/`
- [x] T026 [US6] Integrate depreciation logic into trade assets subtotal calculation in `ZakatStoreService`

---

## Phase 8: User Story 7 - Live Audit Trail (Priority: Unicorn)

**Goal**: Full transparency of changes in collaborative workspaces.

**Independent Test**: Change an asset value and see the entry appear in the "Audit Log" sidebar with timestamp.

### Implementation for User Story 7

- [x] T027 [P] [US7] Create `AuditLogEntry` model in `src/app/core/models/zakat.models.ts`
- [x] T028 [US7] Implement audit logging mechanism in `ZakatStoreService` update methods
- [x] T029 [US7] Create `AuditTrailSidebarComponent` in `src/app/features/pro-dashboard/components/audit-trail/`

---

## Phase 9: User Story 3 - B2B Corporate Workspace & PDF (Priority: P2)

**Goal**: Professional dashboard with official compliance reporting.

**Independent Test**: Click "Generate PDF" on a pro account and receive a formatted Zakat report.

### Implementation for User Story 3

- [x] T030 [P] [US3] Configure `@defer` block for `jsPDF` library in `src/app/features/pro-dashboard/`
- [x] T031 [US3] Implement `PDFReportService` in `src/app/features/corporate/services/`
- [x] T032 [US3] Build `ProDashboardPage` layout in `src/app/features/pro-dashboard/pages/`

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T033 [P] Finalize Emerald Design system polish across all components
- [x] T034 Code cleanup and Signal performance verification
- [x] T035 Run `quickstart.md` validation on all unicorn features
- [x] T036 Perform a final responsive audit for mobile/tablet views

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories.
- **User Stories (Phase 3+)**: All depend on Foundational phase completion.
  - US1 & US2 should be first as they form the B2C core.
  - Unicorn features (US4, US5, US6, US7) can then follow.
- **Polish (Final Phase)**: Depends on all desired user stories being complete.

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel.
- Foundational services (T005-T008) can run in parallel once routing is defined.
- Once Phase 2 is done, B2C Core and B2B Unicorn features can be developed in parallel across different feature directories.
- All tasks marked [P] indicate they occupy unique files/locations and have zero dependencies on other incomplete tasks.
