import { useEmi } from "../context/EmiContext";

export default function Header() {
  const { handleReset, isDarkMode, toggleTheme } = useEmi();

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-blue-900 dark:bg-blue-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
            CS
          </div>
          <div>
            <span className="font-bold text-blue-950 dark:text-white tracking-tight text-sm sm:text-base block leading-none">
              CREDIT SAMADHAAN
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
              Smart Credit & Loan Tools
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Dark / Light Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Dark Mode"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="p-2 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
          >
            {isDarkMode ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="text-xs sm:text-sm font-medium text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-800 px-3 sm:px-3.5 py-1.5 rounded-full transition cursor-pointer"
          >
            Reset Form
          </button>
        </div>
      </div>
    </header>
  );
}