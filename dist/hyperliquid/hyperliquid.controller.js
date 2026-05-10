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
        this.logger.log(`Account summary: ${wallet}`);
        return this.service.getAccountSummary(wallet);
    }
    getTrades({ wallet }, query) {
        this.logger.log(`Trades: ${wallet}`);
        return this.service.getTrades(wallet, query);
    }
    getPositions({ wallet }) {
        this.logger.log(`Positions: ${wallet}`);
        return this.service.getPositions(wallet);
    }
    getFills({ wallet }, query) {
        this.logger.log(`Fills: ${wallet}`);
        return this.service.getTrades(wallet, query);
    }
    getAnalytics({ wallet }, query) {
        this.logger.log(`Analytics: ${wallet}`);
        return this.service.getAnalytics(wallet, query);
    }
    getPnl({ wallet }, query) {
        this.logger.log(`PnL: ${wallet}`);
        return this.service.getPnl(wallet, query);
    }
    getOrders({ wallet }, query) {
        this.logger.log(`Orders: ${wallet}`);
        return this.service.getOrders(wallet, query);
    }
    getTransactions({ wallet }, query) {
        this.logger.log(`Transactions: ${wallet}`);
        return this.service.getTransactions(wallet, query);
    }
    getFunding({ wallet }, query) {
        this.logger.log(`Funding: ${wallet}`);
        return this.service.getFundingHistory(wallet, query);
    }
    getSpot({ wallet }) {
        this.logger.log(`Spot: ${wallet}`);
        return this.service.getSpotBalances(wallet);
    }
};
exports.HyperliquidController = HyperliquidController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Account summary: balance, margin, open positions/orders count' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200 }),
    __param(0, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getAccountSummary", null);
__decorate([
    (0, common_1.Get)('trades'),
    (0, swagger_1.ApiOperation)({ summary: 'Trade history — up to 1000 trades, default last 30 days' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200 }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto, query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getTrades", null);
__decorate([
    (0, common_1.Get)('positions'),
    (0, swagger_1.ApiOperation)({ summary: 'All open perpetual positions' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200 }),
    __param(0, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getPositions", null);
__decorate([
    (0, common_1.Get)('fills'),
    (0, swagger_1.ApiOperation)({ summary: 'Fill history (alias for trades)' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200 }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto, query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getFills", null);
__decorate([
    (0, common_1.Get)('analytics'),
    (0, swagger_1.ApiOperation)({ summary: 'Aggregated analytics: win rate, PnL, volume, recent trades' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({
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
    }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto, query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getAnalytics", null);
__decorate([
    (0, common_1.Get)('pnl'),
    (0, swagger_1.ApiOperation)({ summary: 'PnL breakdown by asset (realized + unrealized)' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200 }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto, query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getPnl", null);
__decorate([
    (0, common_1.Get)('orders'),
    (0, swagger_1.ApiOperation)({ summary: 'Historical orders with status (filled, cancelled, open)' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200 }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto, query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getOrders", null);
__decorate([
    (0, common_1.Get)('transactions'),
    (0, swagger_1.ApiOperation)({ summary: 'Ledger transactions: deposits, withdrawals, vault events' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200 }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto, query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getTransactions", null);
__decorate([
    (0, common_1.Get)('funding'),
    (0, swagger_1.ApiOperation)({ summary: 'Funding payment history' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200 }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto, query_filter_dto_1.QueryFilterDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getFunding", null);
__decorate([
    (0, common_1.Get)('spot'),
    (0, swagger_1.ApiOperation)({ summary: 'Spot token balances' }),
    (0, swagger_1.ApiParam)({ name: 'wallet', example: '0x31ca8395cf837de08b24da3f660e77761dfb974b' }),
    (0, swagger_1.ApiResponse)({ status: 200 }),
    __param(0, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [wallet_param_dto_1.WalletParamDto]),
    __metadata("design:returntype", void 0)
], HyperliquidController.prototype, "getSpot", null);
exports.HyperliquidController = HyperliquidController = HyperliquidController_1 = __decorate([
    (0, swagger_1.ApiTags)('Hyperliquid'),
    (0, common_1.UseInterceptors)(cache_manager_1.CacheInterceptor),
    (0, common_1.Controller)('hyperliquid/user/:wallet'),
    __metadata("design:paramtypes", [hyperliquid_service_1.HyperliquidService])
], HyperliquidController);
//# sourceMappingURL=hyperliquid.controller.js.map