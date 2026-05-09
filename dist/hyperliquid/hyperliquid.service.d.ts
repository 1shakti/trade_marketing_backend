import { HyperliquidApiClient } from './hyperliquid-api.client';
import { HyperliquidFill } from './hyperliquid.interfaces';
import { QueryFilterDto } from './dto/query-filter.dto';
export declare class HyperliquidService {
    private readonly api;
    private readonly logger;
    constructor(api: HyperliquidApiClient);
    getUserFills(wallet: string, query: QueryFilterDto): Promise<HyperliquidFill[]>;
    getUserPositions(wallet: string): Promise<import("./hyperliquid.interfaces").HyperliquidAssetPosition[]>;
    getClearinghouseState(wallet: string): Promise<import("./hyperliquid.interfaces").HyperliquidClearinghouseState>;
    getOpenOrders(wallet: string): Promise<unknown[]>;
    getUserAnalytics(wallet: string, query: QueryFilterDto): Promise<{
        wallet: string;
        totalTrades: number;
        winningTrades: number;
        losingTrades: number;
        winRate: number;
        realizedPnl: number;
        unrealizedPnl: number;
        totalVolume: number;
        positions: import("./hyperliquid.interfaces").HyperliquidAssetPosition[];
        recentTrades: HyperliquidFill[];
    }>;
    getPnl(wallet: string, query: QueryFilterDto): Promise<{
        wallet: string;
        totalRealizedPnl: number;
        unrealizedPnl: number;
        totalPnl: number;
        byAsset: {
            [k: string]: number;
        };
    }>;
    getAccountSummary(wallet: string): Promise<{
        wallet: string;
        marginSummary: {
            accountValue: string;
            totalNtlPos: string;
            totalRawUsd: string;
            totalMarginUsed: string;
        };
        crossMarginSummary: {
            accountValue: string;
            totalNtlPos: string;
            totalRawUsd: string;
            totalMarginUsed: string;
        };
        withdrawable: string;
        openOrdersCount: number;
        positionsCount: number;
    }>;
    getTransactions(wallet: string, query: QueryFilterDto): Promise<{
        wallet: string;
        total: number;
        transactions: {
            time: number;
            timestamp: string;
            hash: string;
            type: string;
            details: {
                [key: string]: unknown;
                type: string;
                usdc?: string;
                vault?: string;
                user?: string;
                requestedUsd?: string;
                commission?: string;
                closingCost?: string;
                basis?: string;
                netWithdrawnUsd?: string;
            };
        }[];
    }>;
    getHistoricalOrders(wallet: string, query: QueryFilterDto): Promise<{
        wallet: string;
        total: number;
        orders: import("./hyperliquid.interfaces").HyperliquidHistoricalOrder[];
    }>;
    getSpotBalances(wallet: string): Promise<{
        wallet: string;
        balances: import("./hyperliquid.interfaces").HyperliquidSpotBalance[];
    }>;
}
