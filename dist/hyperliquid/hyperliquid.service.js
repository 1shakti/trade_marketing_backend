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
const hyperliquid_api_client_1 = require("./hyperliquid-api.client");
function resolveTimeRange(query) {
    if (query.startTime)
        return { startTime: query.startTime, endTime: query.endTime };
    const now = Date.now();
    if (query.range === '7d')
        return { startTime: now - 7 * 24 * 60 * 60 * 1000 };
    if (query.range === '30d')
        return { startTime: now - 30 * 24 * 60 * 60 * 1000 };
    return { startTime: now - 30 * 24 * 60 * 60 * 1000 };
}
function paginate(items, page, limit) {
    const start = (page - 1) * limit;
    return items.slice(start, start + limit);
}
let HyperliquidService = HyperliquidService_1 = class HyperliquidService {
    constructor(api) {
        this.api = api;
        this.logger = new common_1.Logger(HyperliquidService_1.name);
    }
    async getUserFills(wallet, query) {
        const { startTime, endTime } = resolveTimeRange(query);
        const fills = await this.api.getUserFillsByTime(wallet, startTime, endTime);
        const limited = fills.slice(0, 100);
        return paginate(limited, query.page ?? 1, query.limit ?? 100);
    }
    async getUserPositions(wallet) {
        const state = await this.api.getClearinghouseState(wallet);
        return state.assetPositions ?? [];
    }
    async getClearinghouseState(wallet) {
        return this.api.getClearinghouseState(wallet);
    }
    async getOpenOrders(wallet) {
        return this.api.getOpenOrders(wallet);
    }
    async getUserAnalytics(wallet, query) {
        const { startTime, endTime } = resolveTimeRange(query);
        const [fills, state] = await Promise.all([
            this.api.getUserFillsByTime(wallet, startTime, endTime),
            this.api.getClearinghouseState(wallet),
        ]);
        const limited = fills.slice(0, 100);
        let realizedPnl = 0;
        let totalVolume = 0;
        let winningTrades = 0;
        let losingTrades = 0;
        for (const fill of limited) {
            const pnl = parseFloat(fill.closedPnl ?? '0');
            const volume = parseFloat(fill.sz) * parseFloat(fill.px);
            realizedPnl += pnl;
            totalVolume += volume;
            if (pnl > 0)
                winningTrades++;
            else if (pnl < 0)
                losingTrades++;
        }
        const positions = state.assetPositions ?? [];
        const unrealizedPnl = positions.reduce((sum, ap) => sum + parseFloat(ap.position.unrealizedPnl ?? '0'), 0);
        const totalTrades = limited.length;
        const winRate = totalTrades > 0
            ? parseFloat(((winningTrades / totalTrades) * 100).toFixed(2))
            : 0;
        return {
            wallet,
            totalTrades,
            winningTrades,
            losingTrades,
            winRate,
            realizedPnl: parseFloat(realizedPnl.toFixed(2)),
            unrealizedPnl: parseFloat(unrealizedPnl.toFixed(2)),
            totalVolume: parseFloat(totalVolume.toFixed(2)),
            positions,
            recentTrades: limited.slice(0, 10),
        };
    }
    async getPnl(wallet, query) {
        const { startTime, endTime } = resolveTimeRange(query);
        const fills = await this.api.getUserFillsByTime(wallet, startTime, endTime);
        const limited = fills.slice(0, 100);
        const byAsset = {};
        let totalRealizedPnl = 0;
        for (const fill of limited) {
            const pnl = parseFloat(fill.closedPnl ?? '0');
            byAsset[fill.coin] = (byAsset[fill.coin] ?? 0) + pnl;
            totalRealizedPnl += pnl;
        }
        const state = await this.api.getClearinghouseState(wallet);
        const unrealizedPnl = (state.assetPositions ?? []).reduce((sum, ap) => sum + parseFloat(ap.position.unrealizedPnl ?? '0'), 0);
        return {
            wallet,
            totalRealizedPnl: parseFloat(totalRealizedPnl.toFixed(2)),
            unrealizedPnl: parseFloat(unrealizedPnl.toFixed(2)),
            totalPnl: parseFloat((totalRealizedPnl + unrealizedPnl).toFixed(2)),
            byAsset: Object.fromEntries(Object.entries(byAsset).map(([k, v]) => [k, parseFloat(v.toFixed(2))])),
        };
    }
    async getAccountSummary(wallet) {
        const [state, openOrders] = await Promise.all([
            this.api.getClearinghouseState(wallet),
            this.api.getOpenOrders(wallet),
        ]);
        return {
            wallet,
            marginSummary: state.marginSummary,
            crossMarginSummary: state.crossMarginSummary,
            withdrawable: state.withdrawable,
            openOrdersCount: openOrders.length,
            positionsCount: (state.assetPositions ?? []).length,
        };
    }
    async getTransactions(wallet, query) {
        const { startTime, endTime } = resolveTimeRange(query);
        const updates = await this.api.getLedgerUpdates(wallet, startTime, endTime);
        const limited = updates.slice(0, 100);
        const paginated = paginate(limited, query.page ?? 1, query.limit ?? 100);
        return {
            wallet,
            total: limited.length,
            transactions: paginated.map((u) => ({
                time: u.time,
                timestamp: new Date(u.time).toISOString(),
                hash: u.hash,
                type: u.delta.type,
                details: u.delta,
            })),
        };
    }
    async getHistoricalOrders(wallet, query) {
        const orders = await this.api.getHistoricalOrders(wallet);
        const limited = orders.slice(0, 100);
        const paginated = paginate(limited, query.page ?? 1, query.limit ?? 100);
        return {
            wallet,
            total: limited.length,
            orders: paginated,
        };
    }
    async getSpotBalances(wallet) {
        const { balances } = await this.api.getSpotBalances(wallet);
        return { wallet, balances };
    }
};
exports.HyperliquidService = HyperliquidService;
exports.HyperliquidService = HyperliquidService = HyperliquidService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [hyperliquid_api_client_1.HyperliquidApiClient])
], HyperliquidService);
//# sourceMappingURL=hyperliquid.service.js.map