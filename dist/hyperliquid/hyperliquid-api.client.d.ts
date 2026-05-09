import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { HyperliquidFill, HyperliquidClearinghouseState, HyperliquidLedgerUpdate, HyperliquidHistoricalOrder, HyperliquidSpotBalance } from './hyperliquid.interfaces';
export declare class HyperliquidApiClient {
    private readonly http;
    private readonly config;
    private readonly logger;
    private readonly apiUrl;
    constructor(http: HttpService, config: ConfigService);
    post<T>(body: Record<string, unknown>): Promise<T>;
    getUserFills(wallet: string): Promise<HyperliquidFill[]>;
    getUserFillsByTime(wallet: string, startTime: number, endTime?: number): Promise<HyperliquidFill[]>;
    getClearinghouseState(wallet: string): Promise<HyperliquidClearinghouseState>;
    getOpenOrders(wallet: string): Promise<unknown[]>;
    getUserRateLimit(wallet: string): Promise<unknown>;
    getUserFees(wallet: string): Promise<unknown>;
    getLedgerUpdates(wallet: string, startTime: number, endTime?: number): Promise<HyperliquidLedgerUpdate[]>;
    getHistoricalOrders(wallet: string): Promise<HyperliquidHistoricalOrder[]>;
    getSpotBalances(wallet: string): Promise<{
        balances: HyperliquidSpotBalance[];
    }>;
}
