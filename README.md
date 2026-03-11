# Liquidity Crisis Simulator

## Project Overview

The Liquidity Crisis Simulator is a real-time financial system simulation designed to demonstrate how liquidity stress propagates within a banking institution during periods of financial instability. The project models a simplified bank balance sheet and allows users to trigger crisis events such as bank runs, margin calls, and fire-sale asset liquidations.

The system dynamically recalculates the Liquidity Coverage Ratio (LCR) and other market stress indicators, enabling users to observe how financial shocks affect a bank's liquidity position.

The simulator is implemented as a full-stack web application using modern web technologies.

---

## Key Features

* Real-time financial crisis simulation
* Liquidity Coverage Ratio (LCR) calculation
* Interactive crisis event triggers
* Live financial dashboard
* Real-time data updates using WebSockets
* Financial stress visualization through charts

---

## Technologies Used

### Frontend

* React
* Vite
* TypeScript
* Recharts (data visualization)

### Backend

* Node.js
* Express.js
* Socket.io
* TypeScript

---

## Financial Concepts Implemented

### Liquidity Coverage Ratio (LCR)

The Liquidity Coverage Ratio measures a bank's ability to withstand short-term liquidity stress. It is calculated as:

LCR = High Quality Liquid Assets / Net Cash Outflows

The simulator models simplified HQLA components such as:

* Cash
* Treasury securities
* Corporate bonds

---

### Crisis Events

The simulator allows users to trigger several financial stress scenarios:

**Bank Run**
Simulates a sudden withdrawal of deposits, reducing available cash and lowering confidence in the banking system.

**Margin Call**
Represents collateral requirements increasing during market volatility.

**Fire Sale**
Represents forced liquidation of assets to generate liquidity.

---

## Project Structure

```
liquidity_crisis
│
├── server
│   └── Backend crisis simulation engine
│
├── client
│   └── React dashboard interface
│
└── README.md
```

---

## Running the Project

### Start Backend

```
cd server
npx tsc
node dist/index.js
```

Backend runs on:

```
http://localhost:5000
```

---

### Start Frontend

```
cd client/vite-project
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## Learning Outcomes

This project demonstrates:

* Financial crisis modeling
* Real-time system design
* Full-stack web development
* Application of financial risk metrics

---

## Future Improvements

Potential future enhancements include:

* Interbank contagion modeling
* Central bank intervention mechanisms
* Stress testing scenarios
* AI-based crisis response recommendations
