import { HyperliquidService } from './hyperliquid.service';
import { WalletParamDto } from './dto/wallet-param.dto';
import { QueryFilterDto } from './dto/query-filter.dto';
export declare class HyperliquidController {
    private readonly service;
    private readonly logger;
    constructor(service: HyperliquidService);
    getAccountSummary({ wallet }: WalletParamDto): Promise<{
        wallet: string;
        balance: import("ccxt").Balance;
        withdrawable: unknown;
        marginSummary: unknown;
        crossMarginSummary: unknown;
        openPositionsCount: number;
        openOrdersCount: number;
    }>;
    getTrades({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<{
        wallet: string;
        total: number;
        page: number;
        limit: number;
        trades: import("./hyperliquid.service").MappedTrade[];
    }>;
    getPositions({ wallet }: WalletParamDto): Promise<{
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
    getFills({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<{
        wallet: string;
        total: number;
        page: number;
        limit: number;
        trades: import("./hyperliquid.service").MappedTrade[];
    }>;
    getAnalytics({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<{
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
        recentTrades: import("./hyperliquid.service").MappedTrade[];
    }>;
    getPnl({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<{
        wallet: string;
        totalRealizedPnl: number;
        unrealizedPnl: number;
        totalPnl: number;
        byAsset: Record<string, number>;
    }>;
    getOrders({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<{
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
    getTransactions({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<{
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
    getFunding({ wallet }: WalletParamDto, query: QueryFilterDto): Promise<{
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
    getSpot({ wallet }: WalletParamDto): Promise<{
        wallet: string;
        balances: {
            coin: string;
            total: any;
            free: any;
            used: any;
        }[];
    }>;
}
