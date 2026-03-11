import { BalanceSheet } from "../models/BalanceSheet"

export class LiquidityCalculator {

  static calculateHQLA(balance: BalanceSheet) {
    return (
      balance.cash +
      balance.treasuries * 0.95 +
      balance.corporateBonds * 0.75
    )
  }

  static calculateOutflows(balance: BalanceSheet) {
    return (
      balance.deposits * 0.2 +
      balance.repoFunding +
      balance.wholesaleFunding
    )
  }

  static calculateLCR(balance: BalanceSheet) {

    const hqla = this.calculateHQLA(balance)
    const outflows = this.calculateOutflows(balance)

    return (hqla / outflows) * 100
  }

}