"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var HyperliquidController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HyperliquidController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const cache_manager_1 = require("@nestjs/cache-manager");
const hyperliquid_service_1 = require("./hyperliquid.service");
const wallet_param_dto_1 = require("./dto/wallet-param.dto");
const query_filter_dto_1 = require("./dto/query-filter.dto");
let HyperliquidController = HyperliquidController_1 = class HyperliquidController {
    constructor(service) {
        this.service = service;
        this.logger = new common_1.Logger(HyperliquidController_1.name);
    }
    getAccountSummary({ wallet }) {
        this.logger.log(`Account summary requested for ${wallet}`);
        return this.service.getAccountSummary(wallet);
    }
    getTrades({ wallet }, query) {
        this.logger.log(`Trades requested for ${wallet}`);
        return this.service.getUserFills(wallet, query);
    }
    getPositions({ wallet }) {
        this.logger.log(`Positions requested for ${wallet}`);
        return this.service.getUserPositions(wallet);
    }
    getFills({ wallet }, query) {
        this.logger.log(`Fills requested for ${wallet}`);
        return this.service.getUserFills(wallet, query);
    }
    getAnalytics({ wallet }, query) {
        this.logger.log(`Analytics requested for ${wallet}`);
        return this.service.getUserAnalytics(wallet, query);
    }
    getPnl({ wallet }, query) {
        this.logger.log(`PnL requested for ${wallet}`);
        return this.service.getPnl(wallet, query);
    }
    getTransactions({ wallet }, query) {
        this.logger.log(`Transactions requested for ${wallet}`);
        return this.service.getTransactions(wallet, query);
    }
    getOrders({ wallet }, query) {
        this.logger.log(`Orders requested for ${wallet}`);
        return this.service.getHistoricalOrders(wallet, query);
    }
    getSpotBalances({ wallet }) {
        this.logger.log(`Spot balances requested for ${wallet}`);
        return this.service.getSpotBalances(wallet);
    }
};
exports.HyperliquidController = HyperliquidController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get account summary for a wallet' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Account summary' }),
    __param(0, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getAccountSummary", null);
__decorate([
    (0, common_1.Get)('trades'),
    (0, swagger_1.ApiOperation)({ summary: 'Get trade history (fills) for a wallet' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of fills/trades (max 100)' }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto,
        query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getTrades", null);
__decorate([
    (0, common_1.Get)('positions'),
    (0, swagger_1.ApiOperation)({ summary: 'Get open positions for a wallet' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of open positions' }),
    __param(0, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getPositions", null);
__decorate([
    (0, common_1.Get)('fills'),
    (0, swagger_1.ApiOperation)({ summary: 'Get fill history for a wallet' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Fill history (max 100)' }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto,
        query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getFills", null);
__decorate([
    (0, common_1.Get)('analytics'),
    (0, swagger_1.ApiOperation)({ summary: 'Get trading analytics for a wallet' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({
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
    }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto,
        query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getAnalytics", null);
__decorate([
    (0, common_1.Get)('pnl'),
    (0, swagger_1.ApiOperation)({ summary: 'Get PnL breakdown for a wallet' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'PnL summary by asset' }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto,
        query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getPnl", null);
__decorate([
    (0, common_1.Get)('transactions'),
    (0, swagger_1.ApiOperation)({ summary: 'Get transaction history (deposits, withdrawals, vault events)' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({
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
    }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto,
        query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getTransactions", null);
__decorate([
    (0, common_1.Get)('orders'),
    (0, swagger_1.ApiOperation)({ summary: 'Get historical orders for a wallet' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Historical orders with status' }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto,
        query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getOrders", null);
__decorate([
    (0, common_1.Get)('spot'),
    (0, swagger_1.ApiOperation)({ summary: 'Get spot token balances for a wallet' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Spot balances' }),
    __param(0, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getSpotBalances", null);
exports.HyperliquidController = HyperliquidController = HyperliquidController_1 = __decorate([
    (0, swagger_1.ApiTags)('Hyperliquid'),
    (0, common_1.UseInterceptors)(cache_manager_1.CacheInterceptor),
    (0, common_1.Controller)('hyperliquid/user/:wallet'),
    __metadata("design:paramtypes", [hyperliquid_service_1.HyperliquidService])
], HyperliquidController);
//# sourceMappingURL=hyperliquid.controller.js.map