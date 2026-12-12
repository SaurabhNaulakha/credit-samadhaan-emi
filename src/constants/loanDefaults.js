export const DEFAULT_LOAN_STATE = {
  loanAmount: "",
  interestRate: "",
  tenure: "",
  tenureType: "months",
};

export const AMOUNT_PRESETS = [
  { label: "₹1 Lakh", value: "100000" },
  { label: "₹5 Lakhs", value: "500000" },
  { label: "₹10 Lakhs", value: "1000000" },
  { label: "₹25 Lakhs", value: "2500000" },
];

export const CIBIL_TIPS = {
  whatWorks: [
    "Pay every EMI on or before the due date—set up auto-debit so you never miss one.",
    "Keep total monthly EMIs comfortably under 30–40% of your monthly income.",
  ],
  whatToAvoid: [
    "Applying to multiple lenders at once, which creates multiple hard enquiries.",
    "Missing even a single EMI—late payments report as Days Past Due (DPD) and hurt your score.",
  ],
};