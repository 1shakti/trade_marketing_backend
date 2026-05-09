import { Injectable, Logger } from '@nestjs/common';
import { HyperliquidApiClient } from './hyperliquid-api.client';
import { HyperliquidFill } from './hyperliquid.interfaces';
import { QueryFilterDto } from './dto/query-filter.dto';

/** Resolves a QueryFilterDto into a { startTime, endTime } pair in Unix ms */
function resolveTimeRange(query: QueryFilterDto): {
  startTime?: number;
  endTime?: number;
} {
  if (query.startTime) return { startTime: query.startTime, endTime: query.endTime };

  const now = Date.now();
  if (query.range === '7d') return { startTime: now - 7 * 24 * 60 * 60 * 1000 };
  if (query.range === '30d') return { startTime: now - 30 * 24 * 60 * 60 * 1000 };

  // Default: last 30 days
  return { startTime: now - 30 * 24 * 60 * 60 * 1000 };
}

function paginate<T>(items: T[], page: number, limit: number): T[] {
  const start = (page - 1) * limit;
  return items.slice(start, start + limit);
}

@Injectable()
export class HyperliquidService {
  private readonly logger = new Logger(HyperliquidService.name);

  constructor(private readonly api: HyperliquidApiClient) {}

  async getUserFills(
    wallet: string,
    query: QueryFilterDto,
  ): Promise<HyperliquidFill[]> {
    const { startTime, endTime } = resolveTimeRange(query);
    const fills = await this.api.getUserFillsByTime(wallet, startTime!, endTime);
    const limited = fills.slice(0, 100);
    return paginate(limited, query.page ?? 1, query.limit ?? 100);
  }

  async getUserPositions(wallet: string) {
    const state = await this.api.getClearinghouseState(wallet);
    return state.assetPositions ?? [];
  }

  async getClearinghouseState(wallet: string) {
    return this.api.getClearinghouseState(wallet);
  }

  async getOpenOrders(wallet: string) {
    return this.api.getOpenOrders(wallet);
  }

  async getUserAnalytics(wallet: string, query: QueryFilterDto) {
    const { startTime, endTime } = resolveTimeRange(query);

    const [fills, state] = await Promise.all([
      this.api.getUserFillsByTime(wallet, startTime!, endTime),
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
      if (pnl > 0) winningTrades++;
      else if (pnl < 0) losingTrades++;
    }

    const positions = state.assetPositions ?? [];
    const unrealizedPnl = positions.reduce(
      (sum, ap) => sum + parseFloat(ap.position.unrealizedPnl ?? '0'),
      0,
    );

    const totalTrades = limited.length;
    const winRate =
      totalTrades > 0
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

  async getPnl(wallet: string, query: QueryFilterDto) {
    const { startTime, endTime } = resolveTimeRange(query);
    const fills = await this.api.getUserFillsByTime(wallet, startTime!, endTime);
    const limited = fills.slice(0, 100);

    const byAsset: Record<string, number> = {};
    let totalRealizedPnl = 0;

    for (const fill of limited) {
      const pnl = parseFloat(fill.closedPnl ?? '0');
      byAsset[fill.coin] = (byAsset[fill.coin] ?? 0) + pnl;
      totalRealizedPnl += pnl;
    }

    const state = await this.api.getClearinghouseState(wallet);
    const unrealizedPnl = (state.assetPositions ?? []).reduce(
      (sum, ap) => sum + parseFloat(ap.position.unrealizedPnl ?? '0'),
      0,
    );

    return {
      wallet,
      totalRealizedPnl: parseFloat(totalRealizedPnl.toFixed(2)),
      unrealizedPnl: parseFloat(unrealizedPnl.toFixed(2)),
      totalPnl: parseFloat((totalRealizedPnl + unrealizedPnl).toFixed(2)),
      byAsset: Object.fromEntries(
        Object.entries(byAsset).map(([k, v]) => [k, parseFloat(v.toFixed(2))]),
      ),
    };
  }

  async getAccountSummary(wallet: string) {
    const [state, openOrders] = await Promise.all([
      this.api.getClearinghouseState(wallet),
      this.api.getOpenOrders(wallet),
    ]);

    return {
      wallet,
      marginSummary: state.marginSummary,
      crossMarginSummary: state.crossMarginSummary,
      withdrawable: state.withdrawable,
      openOrdersCount: (openOrders as unknown[]).length,
      positionsCount: (state.assetPositions ?? []).length,
    };
  }

  /** Ledger transactions: deposits, withdrawals, vault events */
  async getTransactions(wallet: string, query: QueryFilterDto) {
    const { startTime, endTime } = resolveTimeRange(query);
    const updates = await this.api.getLedgerUpdates(wallet, startTime!, endTime);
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

  /** Historical orders with status (filled, cancelled, open) */
  async getHistoricalOrders(wallet: string, query: QueryFilterDto) {
    const orders = await this.api.getHistoricalOrders(wallet);
    const limited = orders.slice(0, 100);
    const paginated = paginate(limited, query.page ?? 1, query.limit ?? 100);

    return {
      wallet,
      total: limited.length,
      orders: paginated,
    };
  }

  /** Spot token balances */
  async getSpotBalances(wallet: string) {
    const { balances } = await this.api.getSpotBalances(wallet);
    return { wallet, balances };
  }
}
