import {
  Controller,
  Get,
  Param,
  Query,
  UseInterceptors,
  Logger,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';
import { CacheInterceptor } from '@nestjs/cache-manager';
import { HyperliquidService } from './hyperliquid.service';
import { WalletParamDto } from './dto/wallet-param.dto';
import { QueryFilterDto } from './dto/query-filter.dto';

/**
 * Public analytics endpoints — no auth required.
 * All data is fetched from the Hyperliquid public Info API using wallet address only.
 *
 * Test wallets:
 *   0x31ca8395cf837de08b24da3f660e77761dfb974b
 *   0x000000000000000000000000000000000000dead
 */
@ApiTags('Hyperliquid')
@UseInterceptors(CacheInterceptor)
@Controller('hyperliquid/user/:wallet')
export class HyperliquidController {
  private readonly logger = new Logger(HyperliquidController.name);

  constructor(private readonly service: HyperliquidService) {}

  /**
   * GET /hyperliquid/user/:wallet
   * Full account summary: margin, positions count, open orders count.
   */
  @Get()
  @ApiOperation({ summary: 'Get account summary for a wallet' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200, description: 'Account summary' })
  getAccountSummary(@Param() { wallet }: WalletParamDto) {
    this.logger.log(`Account summary requested for ${wallet}`);
    return this.service.getAccountSummary(wallet);
  }

  /**
   * GET /hyperliquid/user/:wallet/trades
   * User fills (trades) with time range and pagination.
   */
  @Get('trades')
  @ApiOperation({ summary: 'Get trade history (fills) for a wallet' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200, description: 'List of fills/trades (max 100)' })
  getTrades(
    @Param() { wallet }: WalletParamDto,
    @Query() query: QueryFilterDto,
  ) {
    this.logger.log(`Trades requested for ${wallet}`);
    return this.service.getUserFills(wallet, query);
  }

  /**
   * GET /hyperliquid/user/:wallet/positions
   * Open positions from clearinghouse state.
   */
  @Get('positions')
  @ApiOperation({ summary: 'Get open positions for a wallet' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200, description: 'List of open positions' })
  getPositions(@Param() { wallet }: WalletParamDto) {
    this.logger.log(`Positions requested for ${wallet}`);
    return this.service.getUserPositions(wallet);
  }

  /**
   * GET /hyperliquid/user/:wallet/fills
   * Raw fills with optional time range filter.
   */
  @Get('fills')
  @ApiOperation({ summary: 'Get fill history for a wallet' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200, description: 'Fill history (max 100)' })
  getFills(
    @Param() { wallet }: WalletParamDto,
    @Query() query: QueryFilterDto,
  ) {
    this.logger.log(`Fills requested for ${wallet}`);
    return this.service.getUserFills(wallet, query);
  }

  /**
   * GET /hyperliquid/user/:wallet/analytics
   * Aggregated analytics: win rate, PnL, volume, recent trades.
   */
  @Get('analytics')
  @ApiOperation({ summary: 'Get trading analytics for a wallet' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({
    status: 200,
    description: 'Analytics summary',
    schema: {
      example: {
        wallet: '0x31ca8395cf837de08b24da3f660e77761dfb974b',
        totalTrades: 85,
        winningTrades: 52,
        losingTrades: 33,
        winRate: 61.17,
        realizedPnl: 1245.22,
        unrealizedPnl: 532.11,
        totalVolume: 452211.55,
        positions: [],
        recentTrades: [],
      },
    },
  })
  getAnalytics(
    @Param() { wallet }: WalletParamDto,
    @Query() query: QueryFilterDto,
  ) {
    this.logger.log(`Analytics requested for ${wallet}`);
    return this.service.getUserAnalytics(wallet, query);
  }

  /**
   * GET /hyperliquid/user/:wallet/pnl
   * Realized + unrealized PnL breakdown by asset.
   */
  @Get('pnl')
  @ApiOperation({ summary: 'Get PnL breakdown for a wallet' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200, description: 'PnL summary by asset' })
  getPnl(
    @Param() { wallet }: WalletParamDto,
    @Query() query: QueryFilterDto,
  ) {
    this.logger.log(`PnL requested for ${wallet}`);
    return this.service.getPnl(wallet, query);
  }

  /**
   * GET /hyperliquid/user/:wallet/transactions
   * Ledger updates: deposits, withdrawals, vault deposits/withdrawals.
   */
  @Get('transactions')
  @ApiOperation({ summary: 'Get transaction history (deposits, withdrawals, vault events)' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({
    status: 200,
    description: 'Ledger transactions',
    schema: {
      example: {
        wallet: '0x31ca8395cf837de08b24da3f660e77761dfb974b',
        total: 5,
        transactions: [
          {
            time: 1700492336362,
            timestamp: '2023-11-20T12:38:56.362Z',
            hash: '0x1d38de3a...',
            type: 'vaultDeposit',
            details: { vault: '0x...', usdc: '373820.12' },
          },
        ],
      },
    },
  })
  getTransactions(
    @Param() { wallet }: WalletParamDto,
    @Query() query: QueryFilterDto,
  ) {
    this.logger.log(`Transactions requested for ${wallet}`);
    return this.service.getTransactions(wallet, query);
  }

  /**
   * GET /hyperliquid/user/:wallet/orders
   * Historical orders with status: filled, cancelled, open.
   */
  @Get('orders')
  @ApiOperation({ summary: 'Get historical orders for a wallet' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200, description: 'Historical orders with status' })
  getOrders(
    @Param() { wallet }: WalletParamDto,
    @Query() query: QueryFilterDto,
  ) {
    this.logger.log(`Orders requested for ${wallet}`);
    return this.service.getHistoricalOrders(wallet, query);
  }

  /**
   * GET /hyperliquid/user/:wallet/spot
   * Spot token balances.
   */
  @Get('spot')
  @ApiOperation({ summary: 'Get spot token balances for a wallet' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200, description: 'Spot balances' })
  getSpotBalances(@Param() { wallet }: WalletParamDto) {
    this.logger.log(`Spot balances requested for ${wallet}`);
    return this.service.getSpotBalances(wallet);
  }
}
