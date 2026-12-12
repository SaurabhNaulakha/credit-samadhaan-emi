import { CIBIL_TIPS } from "../constants/loanDefaults";

export default function CreditTips() {
  return (
    <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/70 rounded-2xl p-6 transition-colors">
        <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-300 mb-3">
          What works for your CIBIL score
        </h2>
        <ul className="space-y-2 text-sm text-emerald-950/90 dark:text-emerald-100/80">
          {CIBIL_TIPS.whatWorks.map((tip, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/70 rounded-2xl p-6 transition-colors">
        <h2 className="text-base font-bold text-amber-900 dark:text-amber-300 mb-3">
          What to avoid when taking a loan
        </h2>
        <ul className="space-y-2 text-sm text-amber-950/90 dark:text-amber-100/80">
          {CIBIL_TIPS.whatToAvoid.map((tip, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-amber-600 dark:text-amber-400 font-bold">!</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}