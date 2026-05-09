import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
import { HyperliquidModule } from './hyperliquid/hyperliquid.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    // ttl is in milliseconds for cache-manager v7 / @nestjs/cache-manager v3
    CacheModule.register({
      isGlobal: true,
      ttl: parseInt(process.env.CACHE_TTL ?? '30000', 10),
    }),
    HyperliquidModule,
  ],
})
export class AppModule {}
