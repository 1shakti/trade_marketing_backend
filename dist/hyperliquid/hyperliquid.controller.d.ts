import { HyperliquidService } from './hyperliquid.service';
import { WalletParamDto } from './dto/wallet-param.dto';
import { QueryFilterDto } from './dto/query-filter.dto';
export declare class HyperliquidController {
    private readonly service;
    private readonly logger;
    constructor(service: HyperliquidService);
    getAccountSummary({ wallet }: WalletParamDto): Promise<{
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
    getTrades({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<import("./hyperliquid.interfaces").HyperliquidFill[]>;
    getPositions({ wallet }: WalletParamDto): Promise<import("./hyperliquid.interfaces").HyperliquidAssetPosition[]>;
    getFills({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<import("./hyperliquid.interfaces").HyperliquidFill[]>;
    getAnalytics({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<{
        wallet: string;
        totalTrades: number;
        winningTrades: number;
        losingTrades: number;
        winRate: number;
        realizedPnl: number;
        unrealizedPnl: number;
        totalVolume: number;
        positions: import("./hyperliquid.interfaces").HyperliquidAssetPosition[];
        recentTrades: import("./hyperliquid.interfaces").HyperliquidFill[];
    }>;
    getPnl({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<{
        wallet: string;
        totalRealizedPnl: number;
        unrealizedPnl: number;
        totalPnl: number;
        byAsset: {
            [k: string]: number;
        };
    }>;
    getTransactions({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<{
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
    getOrders({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<{
        wallet: string;
        total: number;
        orders: import("./hyperliquid.interfaces").HyperliquidHistoricalOrder[];
    }>;
    getSpotBalances({ wallet }: WalletParamDto): Promise<{
        wallet: string;
        balances: import("./hyperliquid.interfaces").HyperliquidSpotBalance[];
    }>;
}
