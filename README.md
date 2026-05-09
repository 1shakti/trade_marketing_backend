# Trade Marketing Backend

NestJS backend that fetches public Hyperliquid trading data using only a wallet address.
No authentication, no wallet connection, no private keys required.

## Setup

```bash
npm install
cp .env.example .env
npm run start:dev
```

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `HYPERLIQUID_API` | `https://api.hyperliquid.xyz/info` | Hyperliquid Info API URL |
| `PORT` | `3000` | Server port |
| `CACHE_TTL` | `30000` | Cache TTL in milliseconds |

## Swagger UI

```
http://localhost:3000/api/docs
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/hyperliquid/user/:wallet` | Account summary |
| GET | `/hyperliquid/user/:wallet/trades` | Trade history (max 100) |
| GET | `/hyperliquid/user/:wallet/positions` | Open positions |
| GET | `/hyperliquid/user/:wallet/fills` | Fill history |
| GET | `/hyperliquid/user/:wallet/analytics` | Aggregated analytics |
| GET | `/hyperliquid/user/:wallet/pnl` | PnL breakdown by asset |

## Query Parameters

| Param | Type | Description |
|---|---|---|
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (max: 100) |
| `range` | `7d` \| `30d` | Preset time range (default: 30d) |
| `startTime` | number | Custom start time (Unix ms) |
| `endTime` | number | Custom end time (Unix ms) |

## Example cURL Calls

```bash
# Account summary
curl http://localhost:3000/hyperliquid/user/0x31ca8395cf837de08b24da3f660e77761dfb974b

# Trades (last 30 days)
curl "http://localhost:3000/hyperliquid/user/0x31ca8395cf837de08b24da3f660e77761dfb974b/trades?range=30d"

# Trades (last 7 days, page 1)
curl "http://localhost:3000/hyperliquid/user/0x31ca8395cf837de08b24da3f660e77761dfb974b/trades?range=7d&page=1&limit=20"

# Open positions
curl http://localhost:3000/hyperliquid/user/0x31ca8395cf837de08b24da3f660e77761dfb974b/positions

# Fill history
curl http://localhost:3000/hyperliquid/user/0x31ca8395cf837de08b24da3f660e77761dfb974b/fills

# Analytics
curl http://localhost:3000/hyperliquid/user/0x31ca8395cf837de08b24da3f660e77761dfb974b/analytics

# PnL
curl http://localhost:3000/hyperliquid/user/0x31ca8395cf837de08b24da3f660e77761dfb974b/pnl

# Custom date range
curl "http://localhost:3000/hyperliquid/user/0x31ca8395cf837de08b24da3f660e77761dfb974b/trades?startTime=1700000000000&endTime=1710000000000"
```

## Test Wallets

- `0x31ca8395cf837de08b24da3f660e77761dfb974b`
- `0x000000000000000000000000000000000000dead`

## Analytics Response Example

```json
{
  "wallet": "0x31ca8395cf837de08b24da3f660e77761dfb974b",
  "totalTrades": 85,
  "winningTrades": 52,
  "losingTrades": 33,
  "winRate": 61.17,
  "realizedPnl": 1245.22,
  "unrealizedPnl": 532.11,
  "totalVolume": 452211.55,
  "positions": [],
  "recentTrades": []
}
```

## Direct Hyperliquid API Reference

```bash
# User fills
curl -X POST https://api.hyperliquid.xyz/info \
  -H 'Content-Type: application/json' \
  -d '{"type":"userFills","user":"0x31ca8395cf837de08b24da3f660e77761dfb974b"}'

# Clearinghouse state (positions)
curl -X POST https://api.hyperliquid.xyz/info \
  -H 'Content-Type: application/json' \
  -d '{"type":"clearinghouseState","user":"0x31ca8395cf837de08b24da3f660e77761dfb974b"}'

# Open orders
curl -X POST https://api.hyperliquid.xyz/info \
  -H 'Content-Type: application/json' \
  -d '{"type":"openOrders","user":"0x31ca8395cf837de08b24da3f660e77761dfb974b"}'
```
