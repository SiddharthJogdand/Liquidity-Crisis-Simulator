"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiquidityCalculator = void 0;
class LiquidityCalculator {
    static calculateHQLA(balance) {
        return (balance.cash +
            balance.treasuries * 0.95 +
            balance.corporateBonds * 0.75);
    }
    static calculateOutflows(balance) {
        return (balance.deposits * 0.2 +
            balance.repoFunding +
            balance.wholesaleFunding);
    }
    static calculateLCR(balance) {
        const hqla = this.calculateHQLA(balance);
        const outflows = this.calculateOutflows(balance);
        return (hqla / outflows) * 100;
    }
}
exports.LiquidityCalculator = LiquidityCalculator;
