export interface HyperliquidFill {
    coin: string;
    px: string;
    sz: string;
    side: 'B' | 'A';
    time: number;
    startPosition: string;
    dir: string;
    closedPnl: string;
    hash: string;
    oid: number;
    crossed: boolean;
    fee: string;
    tid: number;
    feeToken: string;
}
export interface HyperliquidPosition {
    coin: string;
    szi: string;
    entryPx: string;
    positionValue: string;
    unrealizedPnl: string;
    returnOnEquity: string;
    liquidationPx: string | null;
    marginUsed: string;
    maxLeverage: number;
    leverage: {
        type: string;
        value: number;
    };
    cumFunding: {
        allTime: string;
        sinceOpen: string;
        sinceChange: string;
    };
}
export interface HyperliquidAssetPosition {
    position: HyperliquidPosition;
    type: string;
}
export interface HyperliquidLedgerUpdate {
    time: number;
    hash: string;
    delta: {
        type: string;
        usdc?: string;
        vault?: string;
        user?: string;
        requestedUsd?: string;
        commission?: string;
        closingCost?: string;
        basis?: string;
        netWithdrawnUsd?: string;
        [key: string]: unknown;
    };
}
export interface HyperliquidHistoricalOrder {
    order: {
        coin: string;
        side: 'B' | 'A';
        limitPx: string;
        sz: string;
        oid: number;
        timestamp: number;
        orderType: string;
        origSz: string;
        tif: string;
        reduceOnly: boolean;
        isTrigger: boolean;
        triggerPx: string;
        triggerCondition: string;
        isPositionTpsl: boolean;
        cloid: string | null;
        children: unknown[];
    };
    status: string;
    statusTimestamp: number;
}
export interface HyperliquidSpotBalance {
    coin: string;
    token: number;
    hold: string;
    total: string;
    entryNtl: string;
}
export interface HyperliquidClearinghouseState {
    assetPositions: HyperliquidAssetPosition[];
    crossMarginSummary: {
        accountValue: string;
        totalNtlPos: string;
        totalRawUsd: string;
        totalMarginUsed: string;
    };
    marginSummary: {
        accountValue: string;
        totalNtlPos: string;
        totalRawUsd: string;
        totalMarginUsed: string;
    };
    crossMaintenanceMarginUsed: string;
    withdrawable: string;
    time: number;
}
