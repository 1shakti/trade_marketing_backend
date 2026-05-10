import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as ccxt from 'ccxt';

/**
 * Thin wrapper around the ccxt Hyperliquid exchange.
 * Uses walletAddress only — no private key, no signing required.
 * All methods are read-only public data fetches.
 */
@Injectable()
export class HyperliquidCcxtClient {
  private readonly logger = new Logger(HyperliquidCcxtClient.name);

  /** Create a per-request exchange instance bound to a wallet address */
  forWallet(wallet: string): ccxt.hyperliquid {
    return new ccxt.hyperliquid({
      walletAddress: wallet,
      timeout: 10000,
    });
  }

  /** Wrap ccxt calls with unified error handling */
  async call<T>(wallet: string, fn: (ex: ccxt.hyperliquid) => Promise<T>): Promise<T> {
    try {
      return await fn(this.forWallet(wallet));
    } catch (err: unknown) {
      const e = err as Error;
      this.logger.error(`CCXT Hyperliquid error [${wallet}]: ${e.message}`);

      if (e instanceof ccxt.RateLimitExceeded) {
        throw new HttpException('Rate limit exceeded. Try again later.', HttpStatus.TOO_MANY_REQUESTS);
      }
      if (e instanceof ccxt.RequestTimeout) {
        throw new HttpException('Hyperliquid API timed out.', HttpStatus.GATEWAY_TIMEOUT);
      }
      if (e instanceof ccxt.BadSymbol || e instanceof ccxt.BadRequest) {
        throw new HttpException(e.message, HttpStatus.BAD_REQUEST);
      }
      throw new HttpException('Failed to fetch data from Hyperliquid.', HttpStatus.BAD_GATEWAY);
    }
  }
}
