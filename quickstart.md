# Nisab Quickstart Guide

## Prerequisites
- Node.js v18+ 
- npm or yarn

## Installation

1. Clone the repository
```bash
git clone <repo-url>
cd nisab
```

2. Install dependencies
```bash
npm install
```

3. Environment Setup
The project works out of the box for development. For live market prices, ensure the BFF (Backend for Frontend) is running if used in production.

## Running the Project

### Development Mode (SPA + SSR + BFF)
```bash
npm start
```
This command typically runs the Angular dev server and the Node.js BFF proxy.

### Production Build
```bash
npm run build
```

## Testing the Zero-Knowledge Privacy
1. Open the application in your browser.
2. Enter some financial data.
3. Open Developer Tools -> Application -> Local Storage.
4. You will see an entry starting with `nisab_`. The content is AES-GCM encrypted.
5. Refresh the page; your data should restore instantly without any network requests in the 'Network' tab.

## Contact & Support
For Fiqh logic or technical issues, please refer to the `specs/001-nisab-core-mvp/docs` directory.
