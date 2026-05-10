import { Module } from '@nestjs/common';
import { HyperliquidCcxtClient } from './hyperliquid-ccxt.client';
import { HyperliquidService } from './hyperliquid.service';
import { HyperliquidController } from './hyperliquid.controller';

@Module({
  controllers: [HyperliquidController],
  providers: [HyperliquidCcxtClient, HyperliquidService],
  exports: [HyperliquidService],
})
export class HyperliquidModule {}
