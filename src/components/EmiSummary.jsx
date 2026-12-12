import { formatINR } from "../utils/emiCalculations";
import { useEmi } from "../context/EmiContext";

export default function EmiSummary() {
  const { result } = useEmi();

  return (
    <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between transition-colors">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Check the numbers
        </span>

        {/* Monthly EMI Card */}
        <div className="mt-3 bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900 rounded-2xl p-5">
          <p className="text-sm font-medium text-blue-900 dark:text-blue-300">
            Your Monthly EMI
          </p>
          <p className="text-3xl sm:text-4xl font-extrabold text-blue-950 dark:text-white mt-1">
            {formatINR(result.monthlyEmi)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Payable every month for{" "}
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {result.totalMonths} months
            </span>
          </p>
        </div>

        {/* Principal vs Interest Bar */}
        <div className="mt-6">
          <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            <span>Principal ({result.principalPercent}%)</span>
            <span>Interest ({result.interestPercent}%)</span>
          </div>
          <div className="w-full h-3 bg-amber-400 rounded-full overflow-hidden flex">
            <div
              className="bg-blue-900 dark:bg-blue-500 h-full transition-all duration-300"
              style={{ width: `${result.principalPercent}%` }}
            />
          </div>
        </div>

        {/* Breakdown Rows */}
        <div className="mt-6 space-y-3 border-t border-slate-100 dark:border-slate-800 pt-5 text-sm">
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-900 dark:bg-blue-500 inline-block" />
              Principal Amount
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-100">
              {formatINR(result.principal)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              Total Interest Payable
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-100">
              {formatINR(result.totalInterest)}
            </span>
          </div>
          <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-800 pt-3 text-base">
            <span className="font-bold text-slate-800 dark:text-white">
              Total Amount Payable
            </span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">
              {formatINR(result.totalPayable)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400">
        Formula used: EMI = [P × R × (1+R)ⁿ] / [(1+R)ⁿ - 1]
      </div>
    </div>
  );
}