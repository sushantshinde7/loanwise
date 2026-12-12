# LoanWise: Loan EMI Calculator

Estimate monthly EMI, total interest and total repayment.

## Features

Synced inputs and sliders, validation, Indian currency format, donut chart, yearly schedule, reset, responsive layout.

## Stack

React (Hooks), Vite, JavaScript, custom CSS, Lucide React.

## Formula

`EMI = P × r × (1+r)^n / ((1+r)^n − 1)`, r = annual rate / 1200, n = years × 12. At 0% interest, EMI = P / n.

## Validation

Amount ₹10,000 to ₹1,00,00,000; rate 0 to 30%; tenure 1 to 30 whole years.

## Structure

`src/components` (UI), `src/utils` (calculation, formatting, validation, tests), `src/App.jsx` (state).

## Run

    npm install
    npm run dev
    npm test
    npm run build

## Links

- Live demo: [loanwise](https://loanwise-nine.vercel.app/)
- Repository: [GITHUB REPO](https://github.com/sushantshinde7/loanwise)

## Disclaimer

Estimates only. Actual loan terms, fees, taxes and lender charges may vary.
