import { HyperliquidCcxtClient } from './hyperliquid-ccxt.client';
import { QueryFilterDto } from './dto/query-filter.dto';
export interface MappedTrade {
    id: string;
    timestamp: number;
    datetime: string;
    symbol: string;
    side: string;
    price: number;
    amount: number;
    cost: number;
    fee: unknown;
    closedPnl: number;
    direction: string;
    hash: string;
}
export declare class HyperliquidService {
    private readonly ccxt;
    private readonly logger;
    constructor(ccxt: HyperliquidCcxtClient);
    getTrades(wallet: string, query: QueryFilterDto): Promise<{
        wallet: string;
        total: number;
        page: number;
        limit: number;
        trades: MappedTrade[];
    }>;
    getPositions(wallet: string): Promise<{
        wallet: string;
        total: number;
        positions: {
            symbol: string;
            side: string;
            contracts: number;
            entryPrice: number;
            notional: number;
            leverage: number;
            unrealizedPnl: number;
            liquidationPrice: number;
            marginMode: string;
            collateral: number;
            percentage: number;
            cumFunding: unknown;
        }[];
    }>;
    getBalance(wallet: string): Promise<{
        wallet: string;
        USDC: import("ccxt").Balance;
        withdrawable: unknown;
        marginSummary: unknown;
        crossMarginSummary: unknown;
    }>;
    getOrders(wallet: string, query: QueryFilterDto): Promise<{
        wallet: string;
        total: number;
        page: number;
        limit: number;
        orders: {
            id: string;
            timestamp: number;
            datetime: string;
            symbol: string;
            type: string;
            side: string;
            price: number;
            amount: number;
            filled: number;
            remaining: number;
            status: string;
            timeInForce: string;
            reduceOnly: import("ccxt").Bool;
        }[];
    }>;
    getTransactions(wallet: string, query: QueryFilterDto): Promise<{
        wallet: string;
        total: number;
        page: number;
        limit: number;
        transactions: {
            id: string;
            timestamp: number;
            datetime: string;
            type: string;
            referenceAccount: string;
            info: any;
        }[];
    }>;
    getFundingHistory(wallet: string, query: QueryFilterDto): Promise<{
        wallet: string;
        total: number;
        page: number;
        limit: number;
        funding: {
            symbol: string;
            timestamp: number;
            datetime: string;
            amount: number;
            rate: unknown;
            code: string;
        }[];
    }>;
    getAnalytics(wallet: string, query: QueryFilterDto): Promise<{
        wallet: string;
        period: {
            startTime: number;
            endTime: number;
        };
        totalTrades: number;
        winningTrades: number;
        losingTrades: number;
        winRate: number;
        realizedPnl: number;
        unrealizedPnl: number;
        totalPnl: number;
        totalVolume: number;
        balance: import("ccxt").Balance;
        openPositions: number;
        recentTrades: MappedTrade[];
    }>;
    getPnl(wallet: string, query: QueryFilterDto): Promise<{
        wallet: string;
        totalRealizedPnl: number;
        unrealizedPnl: number;
        totalPnl: number;
        byAsset: Record<string, number>;
    }>;
    getAccountSummary(wallet: string): Promise<{
        wallet: string;
        balance: import("ccxt").Balance;
        withdrawable: unknown;
        marginSummary: unknown;
        crossMarginSummary: unknown;
        openPositionsCount: number;
        openOrdersCount: number;
    }>;
    getSpotBalances(wallet: string): Promise<{
        wallet: string;
        balances: {
            coin: string;
            total: any;
            free: any;
            used: any;
        }[];
    }>;
}
