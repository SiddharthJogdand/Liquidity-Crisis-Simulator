import { BalanceSheet } from "../models/BalanceSheet"
import { MarketState } from "../models/MarketState"
import { LiquidityCalculator } from "./LiquidityCalculator"
import { CrisisEventType } from "../events/CrisisEvents"

export class CrisisEngine {

  private balance: BalanceSheet
  private market: MarketState
  private lcr: number

  constructor() {

    this.balance = {
      cash: 500_000_000,
      treasuries: 800_000_000,
      corporateBonds: 600_000_000,
      equities: 400_000_000,
      illiquidAssets: 300_000_000,

      deposits: 2_000_000_000,
      repoFunding: 500_000_000,
      wholesaleFunding: 400_000_000,
      derivativesExposure: 200_000_000
    }

    this.market = {
      liquidityIndex: 100,
      volatilityIndex: 20,
      stressIndex: 10,
      confidenceIndex: 90
    }

    this.lcr = LiquidityCalculator.calculateLCR(this.balance)
  }

  triggerEvent(event: CrisisEventType) {

    switch(event) {

      case CrisisEventType.BANK_RUN:
        this.balance.deposits -= 300_000_000
        this.balance.cash -= 200_000_000
        this.market.confidenceIndex -= 20
        break

      case CrisisEventType.MARGIN_CALL:
        this.balance.cash -= 150_000_000
        this.market.stressIndex += 15
        break

      case CrisisEventType.FIRE_SALE:
        this.balance.corporateBonds -= 200_000_000
        this.balance.cash += 120_000_000
        break

      case CrisisEventType.FUNDING_FREEZE:
        this.balance.repoFunding += 200_000_000
        this.market.liquidityIndex -= 30
        break
    }

    this.updateMetrics()
  }

  updateMetrics() {

    this.lcr = LiquidityCalculator.calculateLCR(this.balance)

  }

  getState() {

    return {
      balance: this.balance,
      market: this.market,
      lcr: this.lcr
    }

  }

}