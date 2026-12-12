import { createContext, useContext, useState, useEffect } from "react";
import { DEFAULT_LOAN_STATE } from "../constants/loanDefaults";
import { validateLoanInputs, computeEmiBreakdown } from "../utils/emiCalculations";

const EmiContext = createContext(null);

export function EmiProvider({ children }) {
  const [loanAmount, setLoanAmount] = useState(DEFAULT_LOAN_STATE.loanAmount);
  const [interestRate, setInterestRate] = useState(DEFAULT_LOAN_STATE.interestRate);
  const [tenure, setTenure] = useState(DEFAULT_LOAN_STATE.tenure);
  const [tenureType, setTenureType] = useState(DEFAULT_LOAN_STATE.tenureType);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  // Default Light theme (matching Credit Samadhaan's brand style)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("cs-theme") === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("cs-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("cs-theme", "light");
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validateLoanInputs(loanAmount, interestRate, tenure);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setResult(computeEmiBreakdown(loanAmount, interestRate, tenure, tenureType));
  };

  const handleTenureUnitChange = (newType) => {
    if (newType === tenureType) return;
    const currentNum = parseFloat(tenure) || 0;
    let updatedTenure = tenure;

    if (currentNum > 0) {
      updatedTenure =
        newType === "years"
          ? String(Math.max(1, Math.round(currentNum / 12)))
          : String(Math.max(1, currentNum * 12));
      setTenure(updatedTenure);
    }
    setTenureType(newType);

    if (result && !validateLoanInputs(loanAmount, interestRate, updatedTenure)) {
      setResult(computeEmiBreakdown(loanAmount, interestRate, updatedTenure, newType));
    }
  };

  const handleReset = () => {
    setLoanAmount(DEFAULT_LOAN_STATE.loanAmount);
    setInterestRate(DEFAULT_LOAN_STATE.interestRate);
    setTenure(DEFAULT_LOAN_STATE.tenure);
    setTenureType(DEFAULT_LOAN_STATE.tenureType);
    setError("");
    setResult(null);
  };

  return (
    <EmiContext.Provider
      value={{
        loanAmount,
        setLoanAmount,
        interestRate,
        setInterestRate,
        tenure,
        setTenure,
        tenureType,
        error,
        result,
        handleSubmit,
        handleTenureUnitChange,
        handleReset,
        isDarkMode,
        toggleTheme,
      }}
    >
      {children}
    </EmiContext.Provider>
  );
}

export function useEmi() {
  const context = useContext(EmiContext);
  if (!context) {
    throw new Error("useEmi must be used within an EmiProvider");
  }
  return context;
}