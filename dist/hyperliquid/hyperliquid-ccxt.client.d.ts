import * as ccxt from 'ccxt';
export declare class HyperliquidCcxtClient {
    private readonly logger;
    forWallet(wallet: string): ccxt.hyperliquid;
    call<T>(wallet: string, fn: (ex: ccxt.hyperliquid) => Promise<T>): Promise<T>;
}
