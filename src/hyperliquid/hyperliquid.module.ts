import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { HyperliquidApiClient } from './hyperliquid-api.client';
import { HyperliquidService } from './hyperliquid.service';
import { HyperliquidController } from './hyperliquid.controller';

@Module({
  imports: [HttpModule],
  controllers: [HyperliquidController],
  providers: [HyperliquidApiClient, HyperliquidService],
  exports: [HyperliquidService, HyperliquidApiClient],
})
export class HyperliquidModule {}
