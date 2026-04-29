# Implementation Plan: Nisab Core MVP (Unicorn B2B Features)

**Branch**: `001-nisab-core-mvp` | **Date**: 2026-04-15 | **Spec**: [spec.md](file:///C:/Users/001fa/OneDrive/Desktop/nisab/specs/001-nisab-core-mvp/spec.md)

## Summary

This plan outlines the implementation of the Nisab Core MVP with a primary focus on B2B SaaS innovation. We will implement four "Unicorn Features": a **B2B Purification Filter (Tathheer)** for handling non-eligible interest, a **Multi-Currency FX Engine** for global asset valuation, a **Dead-Stock Depreciator** for accurate inventory valuation, and a **Live Audit Trail** for workspace transparency.

The technical approach leverages Angular 21's **Signals** for reactive calculations and **Tailwind CSS v4** for a premium utility-first design. We will also integrate an **Edge BFF** (Backend-for-Frontend) for secure market-rate retrieval.

## Technical Context

**Language/Version**: TypeScript 5.6+, Angular 21 (Standalone)  
**Primary Dependencies**: @angular/signals, Tailwind CSS v4, Lucide Icons, jsPDF (for B2B reports)  
**Storage**: Encrypted LocalStorage (via `LocalStorageService`)  
**Testing**: Vitest for unit tests (Zakat logic), Playwright for UI tests  
**Target Platform**: Modern Browsers (Chrome, Safari, Edge)  
**Project Type**: Progressive Web App (PWA) with Edge BFF  
**Performance Goals**: <50ms UI update latency on input changes, <100ms FX conversion  
**Constraints**: Zero-knowledge on B2C paths, Offline-first capabilities for core calculator  
**Scale/Scope**: MVP phase focusing on Core Calculator + B2B Dashboard (4 major innovative features)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Tech Stack Compliance:** Using Angular v21 with Signals and Tailwind CSS v4. SPA + BFF pattern followed.
- [x] **AI Agent Directives:** 3rd-party API keys proxied via BFF. Utilizing Standalone Components and new Control Flow.
- [x] **UI/UX Paradigm:** Layout depends on "Split Smart Canvas" (Workspace Right, Smart Guide Left).

## Project Structure

### Documentation (this feature)

```text
specs/001-nisab-core-mvp/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (via /speckit.tasks)
```

### Source Code

```text
src/app/
├── core/                # Global services (Auth, Store, Market, Storage)
│   └── services/
├── shared/              # Reusable UI components & layouts
│   ├── components/      # GlobalHeader, MegaFooter
│   └── layouts/         # NisabLayout
└── features/            # Feature-specific modules
    ├── calculator/      # B2C Core Engine
    │   └── components/  # PurificationFilter
    └── pro-dashboard/   # B2B Workspace
        └── components/  # AuditTrail, FxEngine, InventoryDepreciator
```

**Structure Decision**: Standard Angular Feature-based modularity using Domain-Driven Design (DDD) principles.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
