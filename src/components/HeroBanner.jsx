export default function HeroBanner() {
  return (
    <section className="bg-blue-900 dark:bg-slate-900 dark:border-b dark:border-slate-800 text-white py-10 sm:py-12 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-blue-800 dark:bg-blue-950 dark:border dark:border-blue-800 text-blue-100 px-3 py-1 rounded-full mb-3">
          Free Financial Planner
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
          Loan EMI Calculator
        </h1>
        <p className="text-blue-100 dark:text-slate-300 mt-2 max-w-2xl text-sm sm:text-base">
          Enter your loan amount, interest rate, and tenure below to calculate your exact monthly EMI and total interest outgo.
        </p>
      </div>
    </section>
  );
}