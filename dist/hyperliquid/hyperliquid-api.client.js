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
var HyperliquidApiClient_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HyperliquidApiClient = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const config_1 = require("@nestjs/config");
const rxjs_1 = require("rxjs");
let HyperliquidApiClient = HyperliquidApiClient_1 = class HyperliquidApiClient {
    constructor(http, config) {
        this.http = http;
        this.config = config;
        this.logger = new common_1.Logger(HyperliquidApiClient_1.name);
        this.apiUrl = this.config.get('HYPERLIQUID_API', 'https://api.hyperliquid.xyz/info');
    }
    async post(body) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.http.post(this.apiUrl, body, {
                headers: { 'Content-Type': 'application/json' },
                timeout: 10000,
            }));
            return response.data;
        }
        catch (err) {
            const axiosErr = err;
            this.logger.error(`Hyperliquid API error: ${axiosErr.message}`, axiosErr.stack);
            if (axiosErr.response?.status === 429) {
                throw new common_1.HttpException('Hyperliquid rate limit exceeded. Please try again later.', common_1.HttpStatus.TOO_MANY_REQUESTS);
            }
            if (axiosErr.code === 'ECONNABORTED') {
                throw new common_1.HttpException('Hyperliquid API request timed out.', common_1.HttpStatus.GATEWAY_TIMEOUT);
            }
            throw new common_1.HttpException('Failed to fetch data from Hyperliquid API.', common_1.HttpStatus.BAD_GATEWAY);
        }
    }
    getUserFills(wallet) {
        return this.post({ type: 'userFills', user: wallet });
    }
    getUserFillsByTime(wallet, startTime, endTime) {
        const body = {
            type: 'userFillsByTime',
            user: wallet,
            startTime,
        };
        if (endTime)
            body.endTime = endTime;
        return this.post(body);
    }
    getClearinghouseState(wallet) {
        return this.post({
            type: 'clearinghouseState',
            user: wallet,
        });
    }
    getOpenOrders(wallet) {
        return this.post({ type: 'openOrders', user: wallet });
    }
    getUserRateLimit(wallet) {
        return this.post({ type: 'userRateLimit', user: wallet });
    }
    getUserFees(wallet) {
        return this.post({ type: 'userFees', user: wallet });
    }
    getLedgerUpdates(wallet, startTime, endTime) {
        const body = {
            type: 'userNonFundingLedgerUpdates',
            user: wallet,
            startTime,
        };
        if (endTime)
            body.endTime = endTime;
        return this.post(body);
    }
    getHistoricalOrders(wallet) {
        return this.post({
            type: 'historicalOrders',
            user: wallet,
        });
    }
    getSpotBalances(wallet) {
        return this.post({
            type: 'spotClearinghouseState',
            user: wallet,
        });
    }
};
exports.HyperliquidApiClient = HyperliquidApiClient;
exports.HyperliquidApiClient = HyperliquidApiClient = HyperliquidApiClient_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService,
        config_1.ConfigService])
], HyperliquidApiClient);
//# sourceMappingURL=hyperliquid-api.client.js.map