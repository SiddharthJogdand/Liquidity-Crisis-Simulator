# Liquidity Crisis Simulator – Project Documentation

## Introduction

Financial crises often arise when banks face liquidity shortages caused by sudden withdrawals, market volatility, or asset price collapses. The purpose of this project is to simulate simplified liquidity stress scenarios and demonstrate how such crises affect a bank's financial stability.

The simulator provides a real-time environment in which users can trigger financial shocks and observe their effect on a bank's balance sheet and liquidity position.

---

## Objectives

The objectives of this project are:

1. To model a simplified bank balance sheet.
2. To implement liquidity stress scenarios.
3. To calculate financial stability metrics such as the Liquidity Coverage Ratio (LCR).
4. To visualize financial stress using a real-time dashboard.

---

## System Architecture

The simulator follows a full-stack architecture consisting of three primary layers.

### Frontend

The frontend is implemented using React and Vite. It provides a user interface that displays financial indicators and allows users to trigger crisis events.

### Backend

The backend is implemented using Node.js and Express. It contains the simulation engine responsible for updating financial variables and processing crisis events.

### Communication Layer

Real-time communication between the frontend and backend is implemented using Socket.io, allowing financial data to update continuously.

---

## Simulation Model

The system models a simplified bank balance sheet containing:

Assets

* Cash
* Treasury securities
* Corporate bonds
* Equities
* Illiquid assets

Liabilities

* Deposits
* Repo funding
* Wholesale funding
* Derivatives exposure

---

## Liquidity Coverage Ratio

The Liquidity Coverage Ratio (LCR) measures a bank's ability to survive a short-term liquidity crisis.

LCR = High Quality Liquid Assets / Net Cash Outflows

A higher LCR indicates a stronger liquidity position.

---

## Crisis Events

### Bank Run

A bank run simulates a scenario in which depositors withdraw funds simultaneously, reducing the bank's cash reserves.

### Margin Call

Margin calls simulate situations where financial institutions must provide additional collateral during market stress.

### Fire Sale

Fire sales represent the forced liquidation of assets at discounted prices in order to obtain liquidity.

---

## Results

The simulator successfully demonstrates how financial shocks affect liquidity metrics and market stress indicators. Users can observe real-time changes in LCR and market confidence when crisis events occur.

---

## Conclusion

The Liquidity Crisis Simulator provides an interactive tool for understanding the dynamics of financial instability and liquidity stress in banking systems. The project integrates financial theory with modern web technologies to create a real-time simulation environment.
