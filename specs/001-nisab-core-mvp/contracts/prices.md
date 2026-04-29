# Contract: Market Prices API (BFF)

**Endpoint**: `/api/market-prices`
**Method**: `GET`
**Auth**: Session Optional (Required for B2B)

## Response Schema (JSON)

```json
{
  "timestamp": "2026-04-13T16:58:21Z",
  "baseCurrency": "USD",
  "rates": {
    "XAU": 2350.50,  // Gold price per gram (24k)
    "XAG": 28.30,   // Silver price per gram
    "EGP": 48.50    // Exchange rate base USD to EGP
  },
  "karatModifiers": {
    "24": 1.0,
    "21": 0.875,
    "18": 0.75
  }
}
```

## Error Scenarios
- **503 Service Unavailable**: If the 3rd-party price provider is down.
- **429 Too Many Requests**: If the per-IP rate limit is reached.

## Client Usage
- The Angular app polls this every 15 minutes OR when the user adds a weight-based asset.
- Prices are cached in memory on the BFF for 5 minutes.
