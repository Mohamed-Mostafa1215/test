# Nisab Technical Summary

## Architecture
- **Framework**: Angular v21 (Standalone Components).
- **State Management**: Angular Signals (`ZakatStoreService`) as a single source of truth.
- **Persistence**: Encrypted `LocalStorage` (AES-GCM) via `EncryptionService`. No financial data leaves the client.
- **Market Integration**: BFF Proxy (Node.js) for real-time gold/silver prices to avoid API key exposure.
- **B2B Features**: Corporate Workspace with inventory tracking and on-demand PDF report generation (Lazy-loaded).

## Code Structure
- `src/app/core/`: Singleton services (Store, Encryption, LocalStorage, Market).
- `src/app/features/zakat-calculator/`: B2C primary workspace.
- `src/app/features/corporate/`: B2B specialized workspace.
- `src/assets/data/`: Fiqh rules and static data.

## Security & Privacy
- Zero-Knowledge principle: Financial data is encrypted before storage.
- Backend for Frontend (BFF): Protects external Market data provider keys.
- Standalone components reduce overall bundle footprint.

## UI/UX Design
- "Split Smart Canvas" layout.
- Context-aware Fiqh knowledge panel.
- Reactive "Nisab Progress Bar".
