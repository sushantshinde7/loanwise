# LoanWise: Loan EMI Calculator

A responsive React app that estimates your monthly loan instalment (EMI), shows the total interest you would pay, and breaks down repayment year by year.

**[Live demo](https://loanwise-nine.vercel.app/)** · [Repository](https://github.com/sushantshinde7/loanwise)

## Features
- Number inputs and sliders that stay in sync
- Instant results with inline validation messages
- Principal vs interest donut chart (CSS `conic-gradient`, no chart library)
- Year-by-year repayment schedule
- Indian rupee formatting and one-click reset
- Responsive layout with labelled inputs and visible keyboard focus

## Tech stack
React (Hooks), Vite, JavaScript, custom CSS, Lucide React

## Getting started
Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/sushantshinde7/loanwise.git
cd loanwise
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm test` | Run calculation and validation tests |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the build locally |

## How EMI is calculated
Reducing-balance method:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

`P` is the principal, `r` is the annual rate / 1200 and `n` is the tenure in months. At 0% interest, `EMI = P / n`.

## Input limits
| Field | Range |
| --- | --- |
| Loan amount | ₹10,000 to ₹1,00,00,000 |
| Interest rate | 0% to 30% per year |
| Tenure | 1 to 30 whole years |

## Project structure
```
src/
├── components/   # Input field, result panel, repayment schedule
├── utils/        # EMI calculation, formatting, validation, tests
├── App.jsx       # State and page layout
├── App.css       # Component styles
├── index.css     # Design tokens and base styles
└── main.jsx      # Entry point
```

## Disclaimer
This calculator provides an estimate. Actual loan terms, processing fees, taxes and lender charges may vary.