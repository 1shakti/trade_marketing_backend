"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var HyperliquidCcxtClient_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HyperliquidCcxtClient = void 0;
const common_1 = require("@nestjs/common");
const ccxt = require("ccxt");
let HyperliquidCcxtClient = HyperliquidCcxtClient_1 = class HyperliquidCcxtClient {
    constructor() {
        this.logger = new common_1.Logger(HyperliquidCcxtClient_1.name);
    }
    forWallet(wallet) {
        return new ccxt.hyperliquid({
            walletAddress: wallet,
            timeout: 10000,
        });
    }
    async call(wallet, fn) {
        try {
            return await fn(this.forWallet(wallet));
        }
        catch (err) {
            const e = err;
            this.logger.error(`CCXT Hyperliquid error [${wallet}]: ${e.message}`);
            if (e instanceof ccxt.RateLimitExceeded) {
                throw new common_1.HttpException('Rate limit exceeded. Try again later.', common_1.HttpStatus.TOO_MANY_REQUESTS);
            }
            if (e instanceof ccxt.RequestTimeout) {
                throw new common_1.HttpException('Hyperliquid API timed out.', common_1.HttpStatus.GATEWAY_TIMEOUT);
            }
            if (e instanceof ccxt.BadSymbol || e instanceof ccxt.BadRequest) {
                throw new common_1.HttpException(e.message, common_1.HttpStatus.BAD_REQUEST);
            }
            throw new common_1.HttpException('Failed to fetch data from Hyperliquid.', common_1.HttpStatus.BAD_GATEWAY);
        }
    }
};
exports.HyperliquidCcxtClient = HyperliquidCcxtClient;
exports.HyperliquidCcxtClient = HyperliquidCcxtClient = HyperliquidCcxtClient_1 = __decorate([
    (0, common_1.Injectable)()
], HyperliquidCcxtClient);
//# sourceMappingURL=hyperliquid-ccxt.client.js.map