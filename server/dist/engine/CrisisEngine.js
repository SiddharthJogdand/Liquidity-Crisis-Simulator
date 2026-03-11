"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrisisEngine = void 0;
const LiquidityCalculator_1 = require("./LiquidityCalculator");
const CrisisEvents_1 = require("../events/CrisisEvents");
class CrisisEngine {
    constructor() {
        this.balance = {
            cash: 500000000,
            treasuries: 800000000,
            corporateBonds: 600000000,
            equities: 400000000,
            illiquidAssets: 300000000,
            deposits: 2000000000,
            repoFunding: 500000000,
            wholesaleFunding: 400000000,
            derivativesExposure: 200000000
        };
        this.market = {
            liquidityIndex: 100,
            volatilityIndex: 20,
            stressIndex: 10,
            confidenceIndex: 90
        };
        this.lcr = LiquidityCalculator_1.LiquidityCalculator.calculateLCR(this.balance);
    }
    triggerEvent(event) {
        switch (event) {
            case CrisisEvents_1.CrisisEventType.BANK_RUN:
                this.balance.deposits -= 300000000;
                this.balance.cash -= 200000000;
                this.market.confidenceIndex -= 20;
                break;
            case CrisisEvents_1.CrisisEventType.MARGIN_CALL:
                this.balance.cash -= 150000000;
                this.market.stressIndex += 15;
                break;
            case CrisisEvents_1.CrisisEventType.FIRE_SALE:
                this.balance.corporateBonds -= 200000000;
                this.balance.cash += 120000000;
                break;
            case CrisisEvents_1.CrisisEventType.FUNDING_FREEZE:
                this.balance.repoFunding += 200000000;
                this.market.liquidityIndex -= 30;
                break;
        }
        this.updateMetrics();
    }
    updateMetrics() {
        this.lcr = LiquidityCalculator_1.LiquidityCalculator.calculateLCR(this.balance);
    }
    getState() {
        return {
            balance: this.balance,
            market: this.market,
            lcr: this.lcr
        };
    }
}
exports.CrisisEngine = CrisisEngine;
