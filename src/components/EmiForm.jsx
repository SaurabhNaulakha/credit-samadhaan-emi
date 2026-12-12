import { AMOUNT_PRESETS } from "../constants/loanDefaults";
import { useEmi } from "../context/EmiContext";

export default function EmiForm() {
  const {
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
  } = useEmi();

  return (
    <form
      onSubmit={handleSubmit}
      className={`${
        result ? "lg:col-span-7" : "max-w-xl mx-auto w-full"
      } bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 sm:p-8 space-y-5 transition-all duration-300`}
    >
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Enter Loan Details
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Fill in the fields below and click Calculate Monthly EMI
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-medium px-4 py-2.5 rounded-xl"
        >
          {error}
        </div>
      )}

      {/* Loan Amount */}
      <div>
        <label
          htmlFor="loanAmount"
          className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
        >
          Loan Amount (₹)
        </label>
        <div className="relative flex items-center">
          <span className="absolute left-3.5 text-slate-500 dark:text-slate-400 font-semibold text-sm">
            ₹
          </span>
          <input
            id="loanAmount"
            type="number"
            min="1"
            step="any"
            placeholder="e.g. 500000"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
            className="w-full min-w-0 pl-8 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-semibold text-sm focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900/20 dark:focus:ring-blue-500/30 focus:border-blue-900 dark:focus:border-blue-500 transition"
          />
        </div>

        <div className="flex flex-wrap gap-2 mt-2">
          {AMOUNT_PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => setLoanAmount(preset.value)}
              className={`text-xs px-2.5 py-1 rounded-md border transition cursor-pointer ${
                loanAmount === preset.value
                  ? "bg-blue-50 dark:bg-blue-950 border-blue-300 dark:border-blue-700 text-blue-900 dark:text-blue-300 font-semibold"
                  : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Annual Interest Rate */}
      <div>
        <label
          htmlFor="interestRate"
          className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
        >
          Annual Interest Rate (% p.a.)
        </label>
        <div className="relative flex items-center">
          <input
            id="interestRate"
            type="number"
            min="0"
            max="100"
            step="0.01"
            placeholder="e.g. 10.5"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
            className="w-full min-w-0 pl-4 pr-10 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-semibold text-sm focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900/20 dark:focus:ring-blue-500/30 focus:border-blue-900 dark:focus:border-blue-500 transition"
          />
          <span className="absolute right-3.5 text-slate-500 dark:text-slate-400 font-semibold text-sm">
            %
          </span>
        </div>
      </div>

      {/* Loan Tenure */}
      <div>
        <label
          htmlFor="tenure"
          className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
        >
          Loan Tenure
        </label>
        <div className="flex items-stretch gap-2">
          <input
            id="tenure"
            type="number"
            min="1"
            step="1"
            placeholder={tenureType === "years" ? "e.g. 5" : "e.g. 24"}
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            className="flex-1 min-w-0 w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-semibold text-sm focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900/20 dark:focus:ring-blue-500/30 focus:border-blue-900 dark:focus:border-blue-500 transition"
          />
          <div className="inline-flex shrink-0 items-center rounded-xl border border-slate-300 dark:border-slate-700 p-1 bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => handleTenureUnitChange("months")}
              className={`px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold rounded-lg transition cursor-pointer ${
                tenureType === "months"
                  ? "bg-blue-900 dark:bg-blue-600 text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Months
            </button>
            <button
              type="button"
              onClick={() => handleTenureUnitChange("years")}
              className={`px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold rounded-lg transition cursor-pointer ${
                tenureType === "years"
                  ? "bg-blue-900 dark:bg-blue-600 text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Years
            </button>
          </div>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-sm py-3 px-6 rounded-xl shadow-xs transition cursor-pointer"
        >
          Calculate Monthly EMI
        </button>
      </div>
    </form>
  );
}