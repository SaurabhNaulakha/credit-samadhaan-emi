export const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export const validateLoanInputs = (loanAmount, interestRate, tenure) => {
  const principal = parseFloat(loanAmount);
  const annualRate = parseFloat(interestRate);
  const rawTenure = parseFloat(tenure);

  if (!principal || principal <= 0) {
    return "Please enter a valid loan amount greater than 0.";
  }
  if (isNaN(annualRate) || annualRate < 0 || annualRate > 100) {
    return "Please enter a valid interest rate between 0% and 100%.";
  }
  if (!rawTenure || rawTenure <= 0) {
    return "Please enter a valid loan tenure greater than 0.";
  }
  return "";
};

export const computeEmiBreakdown = (loanAmount, interestRate, tenure, tenureType) => {
  const principal = parseFloat(loanAmount);
  const annualRate = parseFloat(interestRate);
  const rawTenure = parseFloat(tenure);
  const totalMonths =
    tenureType === "years" ? Math.round(rawTenure * 12) : Math.round(rawTenure);

  let monthlyEmi = 0;
  let totalPayable = 0;
  let totalInterest = 0;

  if (annualRate === 0) {
    monthlyEmi = principal / totalMonths;
    totalPayable = principal;
    totalInterest = 0;
  } else {
    const monthlyRate = annualRate / 12 / 100;
    const factor = Math.pow(1 + monthlyRate, totalMonths);
    monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
    totalPayable = monthlyEmi * totalMonths;
    totalInterest = totalPayable - principal;
  }

  const principalPercent = Math.round((principal / totalPayable) * 100);
  const interestPercent = 100 - principalPercent;

  return {
    monthlyEmi: Math.round(monthlyEmi),
    totalInterest: Math.round(totalInterest),
    totalPayable: Math.round(totalPayable),
    principal: Math.round(principal),
    totalMonths,
    principalPercent,
    interestPercent,
  };
};