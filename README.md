   ->  Loan EMI Calculator — Credit Samadhaan  <-

A responsive, modular Loan EMI Calculator web application built using **React.js**, **Context API**, and **Tailwind CSS**, inspired by Credit Samadhaan's UI and CIBIL health guidelines.

## Live Demo
->Deployed App:  https://credit-samadhaan-emi-six.vercel.app

## Features
- **Accurate EMI Calculation:** Uses the standard reducing-balance formula `EMI = [P × R × (1+R)ⁿ] / [(1+R)ⁿ - 1]`.
- **Flexible Tenure Unit:** Switch seamlessly between **Months** and **Years** with automatic conversion.
- **Principal vs. Interest Breakdown:** Displays monthly EMI, total interest payable, total repayment amount, and a visual ratio bar.
- **Progressive Disclosure UX:** Clean, focused input form with preset loan amounts and validation before revealing results.
- **Light & Dark Theme:** Persistent theme toggle powered by Context API and `localStorage`.
- **CIBIL Health Tips:** Actionable best practices aligned with Credit Samadhaan's credit improvement guide.

## Folder Structure
```text
src/
├── components/       # Modular UI components (Header, HeroBanner, EmiForm, EmiSummary, CreditTips)
├── constants/        # Default form states, presets, and CIBIL tip data
├── context/          # EmiContext for centralized state and theme management
├── utils/            # Pure EMI calculation, validation, and INR formatting helpers
├── App.jsx
└── index.css
