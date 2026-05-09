import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';
import {
  HyperliquidFill,
  HyperliquidClearinghouseState,
  HyperliquidLedgerUpdate,
  HyperliquidHistoricalOrder,
  HyperliquidSpotBalance,
} from './hyperliquid.interfaces';

/**
 * Low-level client for the Hyperliquid public Info API.
 * All requests are POST to a single endpoint with a `type` discriminator.
 */
@Injectable()
export class HyperliquidApiClient {
  private readonly logger = new Logger(HyperliquidApiClient.name);
  private readonly apiUrl: string;

  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
  ) {
    this.apiUrl = this.config.get<string>(
      'HYPERLIQUID_API',
      'https://api.hyperliquid.xyz/info',
    );
  }

  async post<T>(body: Record<string, unknown>): Promise<T> {
    try {
      const response = await firstValueFrom(
        this.http.post<T>(this.apiUrl, body, {
          headers: { 'Content-Type': 'application/json' },
          timeout: 10000,
        }),
      );
      return response.data;
    } catch (err) {
      const axiosErr = err as AxiosError;
      this.logger.error(
        `Hyperliquid API error: ${axiosErr.message}`,
        axiosErr.stack,
      );

      if (axiosErr.response?.status === 429) {
        throw new HttpException(
          'Hyperliquid rate limit exceeded. Please try again later.',
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }
      if (axiosErr.code === 'ECONNABORTED') {
        throw new HttpException(
          'Hyperliquid API request timed out.',
          HttpStatus.GATEWAY_TIMEOUT,
        );
      }
      throw new HttpException(
        'Failed to fetch data from Hyperliquid API.',
        HttpStatus.BAD_GATEWAY,
      );
    }
  }

  /** Fetch all fills for a wallet */
  getUserFills(wallet: string): Promise<HyperliquidFill[]> {
    return this.post<HyperliquidFill[]>({ type: 'userFills', user: wallet });
  }

  /** Fetch fills since a given Unix ms timestamp */
  getUserFillsByTime(
    wallet: string,
    startTime: number,
    endTime?: number,
  ): Promise<HyperliquidFill[]> {
    const body: Record<string, unknown> = {
      type: 'userFillsByTime',
      user: wallet,
      startTime,
    };
    if (endTime) body.endTime = endTime;
    return this.post<HyperliquidFill[]>(body);
  }

  /** Fetch clearinghouse state (positions + margin summary) */
  getClearinghouseState(wallet: string): Promise<HyperliquidClearinghouseState> {
    return this.post<HyperliquidClearinghouseState>({
      type: 'clearinghouseState',
      user: wallet,
    });
  }

  /** Fetch open orders */
  getOpenOrders(wallet: string): Promise<unknown[]> {
    return this.post<unknown[]>({ type: 'openOrders', user: wallet });
  }

  /** Fetch user rate limit info */
  getUserRateLimit(wallet: string): Promise<unknown> {
    return this.post<unknown>({ type: 'userRateLimit', user: wallet });
  }

  /** Fetch user fee schedule */
  getUserFees(wallet: string): Promise<unknown> {
    return this.post<unknown>({ type: 'userFees', user: wallet });
  }

  /** Fetch non-funding ledger updates: deposits, withdrawals, vault events */
  getLedgerUpdates(
    wallet: string,
    startTime: number,
    endTime?: number,
  ): Promise<HyperliquidLedgerUpdate[]> {
    const body: Record<string, unknown> = {
      type: 'userNonFundingLedgerUpdates',
      user: wallet,
      startTime,
    };
    if (endTime) body.endTime = endTime;
    return this.post<HyperliquidLedgerUpdate[]>(body);
  }

  /** Fetch historical orders (all statuses: filled, cancelled, open) */
  getHistoricalOrders(wallet: string): Promise<HyperliquidHistoricalOrder[]> {
    return this.post<HyperliquidHistoricalOrder[]>({
      type: 'historicalOrders',
      user: wallet,
    });
  }

  /** Fetch spot token balances */
  getSpotBalances(wallet: string): Promise<{ balances: HyperliquidSpotBalance[] }> {
    return this.post<{ balances: HyperliquidSpotBalance[] }>({
      type: 'spotClearinghouseState',
      user: wallet,
    });
  }
}
