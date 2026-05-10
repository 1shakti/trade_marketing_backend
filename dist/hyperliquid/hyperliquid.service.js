"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var HyperliquidService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HyperliquidService = void 0;
const common_1 = require("@nestjs/common");
const hyperliquid_ccxt_client_1 = require("./hyperliquid-ccxt.client");
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const MAX_TRADES = 1000;
const CCXT_PAGE_SIZE = 1000;
function resolveTimeRange(query) {
    if (query.startTime)
        return { startTime: query.startTime, endTime: query.endTime };
    const now = Date.now();
    if (query.range === '7d')
        return { startTime: now - 7 * MS_PER_DAY };
    return { startTime: now - 30 * MS_PER_DAY };
}
function paginate(items, page, limit) {
    return items.slice((page - 1) * limit, (page - 1) * limit + limit);
}
let HyperliquidService = HyperliquidService_1 = class HyperliquidService {
    constructor(ccxt) {
        this.ccxt = ccxt;
        this.logger = new common_1.Logger(HyperliquidService_1.name);
    }
    async getTrades(wallet, query) {
        const { startTime, endTime } = resolveTimeRange(query);
        const allTrades = [];
        let cursor = endTime;
        while (allTrades.length < MAX_TRADES) {
            const params = {};
            if (cursor)
                params.endTime = cursor;
            const batch = await this.ccxt.call(wallet, (ex) => ex.fetchMyTrades(undefined, startTime, CCXT_PAGE_SIZE, params));
            if (!batch.length)
                break;
            const filtered = batch
                .filter((t) => t.timestamp >= startTime)
                .map((t) => ({
                id: t.id ?? '',
                timestamp: t.timestamp ?? 0,
                datetime: t.datetime ?? '',
                symbol: t.symbol ?? '',
                side: t.side ?? '',
                price: t.price ?? 0,
                amount: t.amount ?? 0,
                cost: t.cost ?? 0,
                fee: t.fee,
                closedPnl: parseFloat(t.info?.closedPnl ?? '0'),
                direction: t.info?.dir ?? '',
                hash: t.info?.hash ?? '',
            }));
            allTrades.push(...filtered);
            if (batch.length < CCXT_PAGE_SIZE)
                break;
            const oldest = batch[batch.length - 1].timestamp ?? 0;
            if (oldest <= startTime)
                break;
            cursor = oldest - 1;
        }
        const limited = allTrades.slice(0, MAX_TRADES);
        const page = query.page ?? 1;
        const limit = query.limit ?? 100;
        return {
            wallet,
            total: limited.length,
            page,
            limit,
            trades: paginate(limited, page, limit),
        };
    }
    async getPositions(wallet) {
        const positions = await this.ccxt.call(wallet, (ex) => ex.fetchPositions());
        return {
            wallet,
            total: positions.length,
            positions: positions.map((p) => ({
                symbol: p.symbol,
                side: p.side,
                contracts: p.contracts,
                entryPrice: p.entryPrice,
                notional: p.notional,
                leverage: p.leverage,
                unrealizedPnl: p.unrealizedPnl,
                liquidationPrice: p.liquidationPrice,
                marginMode: p.marginMode,
                collateral: p.collateral,
                percentage: p.percentage,
                cumFunding: p.info?.position
                    ? (p.info.position?.cumFunding ?? null)
                    : null,
            })),
        };
    }
    async getBalance(wallet) {
        const balance = await this.ccxt.call(wallet, (ex) => ex.fetchBalance());
        const info = balance.info;
        return {
            wallet,
            USDC: balance['USDC'],
            withdrawable: info.withdrawable,
            marginSummary: info.marginSummary,
            crossMarginSummary: info.crossMarginSummary,
        };
    }
    async getOrders(wallet, query) {
        const { startTime, endTime } = resolveTimeRange(query);
        const params = {};
        if (endTime)
            params.endTime = endTime;
        const orders = await this.ccxt.call(wallet, (ex) => ex.fetchOrders(undefined, startTime, MAX_TRADES, params));
        const page = query.page ?? 1;
        const limit = query.limit ?? 100;
        return {
            wallet,
            total: orders.length,
            page,
            limit,
            orders: paginate(orders, page, limit).map((o) => ({
                id: o.id,
                timestamp: o.timestamp,
                datetime: o.datetime,
                symbol: o.symbol,
                type: o.type,
                side: o.side,
                price: o.price,
                amount: o.amount,
                filled: o.filled,
                remaining: o.remaining,
                status: o.status,
                timeInForce: o.timeInForce,
                reduceOnly: o.reduceOnly,
            })),
        };
    }
    async getTransactions(wallet, query) {
        const { startTime, endTime } = resolveTimeRange(query);
        const params = {};
        if (endTime)
            params.endTime = endTime;
        const ledger = await this.ccxt.call(wallet, (ex) => ex.fetchLedger(undefined, startTime, MAX_TRADES, params));
        const page = query.page ?? 1;
        const limit = query.limit ?? 100;
        return {
            wallet,
            total: ledger.length,
            page,
            limit,
            transactions: paginate(ledger, page, limit).map((e) => ({
                id: e.id,
                timestamp: e.timestamp,
                datetime: e.datetime,
                type: e.type,
                referenceAccount: e.referenceAccount,
                info: e.info,
            })),
        };
    }
    async getFundingHistory(wallet, query) {
        const { startTime, endTime } = resolveTimeRange(query);
        const params = {};
        if (endTime)
            params.endTime = endTime;
        const funding = await this.ccxt.call(wallet, (ex) => ex.fetchFundingHistory(undefined, startTime, MAX_TRADES, params));
        const page = query.page ?? 1;
        const limit = query.limit ?? 100;
        return {
            wallet,
            total: funding.length,
            page,
            limit,
            funding: paginate(funding, page, limit).map((f) => ({
                symbol: f.symbol,
                timestamp: f.timestamp,
                datetime: f.datetime,
                amount: f.amount,
                rate: f.rate,
                code: f.code,
            })),
        };
    }
    async getAnalytics(wallet, query) {
        const { startTime, endTime } = resolveTimeRange(query);
        const [tradesResult, positionsResult, balance] = await Promise.all([
            this.getTrades(wallet, query),
            this.getPositions(wallet),
            this.getBalance(wallet),
        ]);
        const trades = tradesResult.trades;
        let realizedPnl = 0;
        let totalVolume = 0;
        let winningTrades = 0;
        let losingTrades = 0;
        for (const t of trades) {
            const pnl = t.closedPnl ?? 0;
            realizedPnl += pnl;
            totalVolume += t.cost ?? 0;
            if (pnl > 0)
                winningTrades++;
            else if (pnl < 0)
                losingTrades++;
        }
        const unrealizedPnl = positionsResult.positions.reduce((sum, p) => sum + (p.unrealizedPnl ?? 0), 0);
        const totalTrades = trades.length;
        const winRate = totalTrades > 0
            ? parseFloat(((winningTrades / totalTrades) * 100).toFixed(2))
            : 0;
        return {
            wallet,
            period: { startTime, endTime: endTime ?? Date.now() },
            totalTrades,
            winningTrades,
            losingTrades,
            winRate,
            realizedPnl: parseFloat(realizedPnl.toFixed(2)),
            unrealizedPnl: parseFloat(unrealizedPnl.toFixed(2)),
            totalPnl: parseFloat((realizedPnl + unrealizedPnl).toFixed(2)),
            totalVolume: parseFloat(totalVolume.toFixed(2)),
            balance: balance.USDC,
            openPositions: positionsResult.total,
            recentTrades: trades.slice(0, 10),
        };
    }
    async getPnl(wallet, query) {
        const tradesResult = await this.getTrades(wallet, query);
        const positionsResult = await this.getPositions(wallet);
        const byAsset = {};
        let totalRealizedPnl = 0;
        for (const t of tradesResult.trades) {
            const pnl = t.closedPnl ?? 0;
            byAsset[t.symbol] = parseFloat(((byAsset[t.symbol] ?? 0) + pnl).toFixed(2));
            totalRealizedPnl += pnl;
        }
        const unrealizedPnl = positionsResult.positions.reduce((sum, p) => sum + (p.unrealizedPnl ?? 0), 0);
        return {
            wallet,
            totalRealizedPnl: parseFloat(totalRealizedPnl.toFixed(2)),
            unrealizedPnl: parseFloat(unrealizedPnl.toFixed(2)),
            totalPnl: parseFloat((totalRealizedPnl + unrealizedPnl).toFixed(2)),
            byAsset,
        };
    }
    async getAccountSummary(wallet) {
        const [balance, positionsResult, orders] = await Promise.all([
            this.getBalance(wallet),
            this.getPositions(wallet),
            this.ccxt.call(wallet, (ex) => ex.fetchOpenOrders()),
        ]);
        return {
            wallet,
            balance: balance.USDC,
            withdrawable: balance.withdrawable,
            marginSummary: balance.marginSummary,
            crossMarginSummary: balance.crossMarginSummary,
            openPositionsCount: positionsResult.total,
            openOrdersCount: orders.length,
        };
    }
    async getSpotBalances(wallet) {
        const balance = await this.ccxt.call(wallet, (ex) => ex.fetchBalance({ type: 'spot' }));
        return {
            wallet,
            balances: Object.entries(balance.total ?? {})
                .filter(([, v]) => v > 0)
                .map(([coin, total]) => ({ coin, total, free: balance.free?.[coin], used: balance.used?.[coin] })),
        };
    }
};
exports.HyperliquidService = HyperliquidService;
exports.HyperliquidService = HyperliquidService = HyperliquidService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [hyperliquid_ccxt_client_1.HyperliquidCcxtClient])
], HyperliquidService);
//# sourceMappingURL=hyperliquid.service.js.map