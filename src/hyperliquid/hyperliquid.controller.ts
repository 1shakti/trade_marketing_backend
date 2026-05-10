import { Controller, Get, Param, Query, UseInterceptors, Logger } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CacheInterceptor } from '@nestjs/cache-manager';
import { HyperliquidService } from './hyperliquid.service';
import { WalletParamDto } from './dto/wallet-param.dto';
import { QueryFilterDto } from './dto/query-filter.dto';

/**
 * Public Hyperliquid analytics — wallet address only, no auth.
 * All data fetched via CCXT Hyperliquid integration.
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

  @Get()
  @ApiOperation({ summary: 'Account summary: balance, margin, open positions/orders count' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200 })
  getAccountSummary(@Param() { wallet }: WalletParamDto) {
    this.logger.log(`Account summary: ${wallet}`);
    return this.service.getAccountSummary(wallet);
  }

  @Get('trades')
  @ApiOperation({ summary: 'Trade history — up to 1000 trades, default last 30 days' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200 })
  getTrades(@Param() { wallet }: WalletParamDto, @Query() query: QueryFilterDto) {
    this.logger.log(`Trades: ${wallet}`);
    return this.service.getTrades(wallet, query);
  }

  @Get('positions')
  @ApiOperation({ summary: 'All open perpetual positions' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200 })
  getPositions(@Param() { wallet }: WalletParamDto) {
    this.logger.log(`Positions: ${wallet}`);
    return this.service.getPositions(wallet);
  }

  @Get('fills')
  @ApiOperation({ summary: 'Fill history (alias for trades)' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200 })
  getFills(@Param() { wallet }: WalletParamDto, @Query() query: QueryFilterDto) {
    this.logger.log(`Fills: ${wallet}`);
    return this.service.getTrades(wallet, query);
  }

  @Get('analytics')
  @ApiOperation({ summary: 'Aggregated analytics: win rate, PnL, volume, recent trades' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({
    status: 200,
    schema: {
      example: {
        wallet: '0x31ca8395cf837de08b24da3f660e77761dfb974b',
        totalTrades: 1000,
        winningTrades: 612,
        losingTrades: 388,
        winRate: 61.2,
        realizedPnl: 12450.22,
        unrealizedPnl: 532.11,
        totalPnl: 12982.33,
        totalVolume: 4522115.55,
        openPositions: 5,
        recentTrades: [],
      },
    },
  })
  getAnalytics(@Param() { wallet }: WalletParamDto, @Query() query: QueryFilterDto) {
    this.logger.log(`Analytics: ${wallet}`);
    return this.service.getAnalytics(wallet, query);
  }

  @Get('pnl')
  @ApiOperation({ summary: 'PnL breakdown by asset (realized + unrealized)' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200 })
  getPnl(@Param() { wallet }: WalletParamDto, @Query() query: QueryFilterDto) {
    this.logger.log(`PnL: ${wallet}`);
    return this.service.getPnl(wallet, query);
  }

  @Get('orders')
  @ApiOperation({ summary: 'Historical orders with status (filled, cancelled, open)' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200 })
  getOrders(@Param() { wallet }: WalletParamDto, @Query() query: QueryFilterDto) {
    this.logger.log(`Orders: ${wallet}`);
    return this.service.getOrders(wallet, query);
  }

  @Get('transactions')
  @ApiOperation({ summary: 'Ledger transactions: deposits, withdrawals, vault events' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200 })
  getTransactions(@Param() { wallet }: WalletParamDto, @Query() query: QueryFilterDto) {
    this.logger.log(`Transactions: ${wallet}`);
    return this.service.getTransactions(wallet, query);
  }

  @Get('funding')
  @ApiOperation({ summary: 'Funding payment history' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200 })
  getFunding(@Param() { wallet }: WalletParamDto, @Query() query: QueryFilterDto) {
    this.logger.log(`Funding: ${wallet}`);
    return this.service.getFundingHistory(wallet, query);
  }

  @Get('spot')
  @ApiOperation({ summary: 'Spot token balances' })
  @ApiParam({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' })
  @ApiResponse({ status: 200 })
  getSpot(@Param() { wallet }: WalletParamDto) {
    this.logger.log(`Spot: ${wallet}`);
    return this.service.getSpotBalances(wallet);
  }
}
